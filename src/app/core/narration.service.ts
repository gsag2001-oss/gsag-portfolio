import {
  DOCUMENT,
  Injectable,
  InjectionToken,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NARRATION_CLIPS } from '../content/narration-audio';
import { I18nService } from './i18n.service';
import { Pace, pauseAfter, rankVoices, rateFor, splitSentences, toSpoken } from './speech';

export type NarrationState = 'idle' | 'playing' | 'paused';

/** The browser's speech synthesis, or null where it is unavailable (server, old browsers). */
export interface SpeechEngine {
  readonly synth: SpeechSynthesis;
  utter(text: string): SpeechSynthesisUtterance;
}

export const SPEECH_ENGINE = new InjectionToken<SpeechEngine | null>('SPEECH_ENGINE', {
  providedIn: 'root',
  factory: () => {
    const win = inject(DOCUMENT).defaultView;
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || !win) return null;
    if (!('speechSynthesis' in win) || typeof win.SpeechSynthesisUtterance !== 'function') {
      return null;
    }
    return { synth: win.speechSynthesis, utter: (text) => new win.SpeechSynthesisUtterance(text) };
  },
});

/** The one audio element that plays recorded clips, or null on the server. */
export const CLIP_PLAYER = new InjectionToken<HTMLAudioElement | null>('CLIP_PLAYER', {
  providedIn: 'root',
  factory: () => {
    const win = inject(DOCUMENT).defaultView;
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || !win || typeof win.Audio !== 'function') {
      return null;
    }
    return new win.Audio();
  },
});

const VOICE_KEY = 'gsag-voice';
const PACE_KEY = 'gsag-pace';

/**
 * Optional voice narration. Malayalam plays clips recorded in advance, because
 * many devices have no Malayalam voice; English, and any sentence without a
 * clip, uses the browser's speech synthesis (Web Speech API). Nothing is sent
 * anywhere by this site; when neither works, the controls are not shown.
 *
 * To sound natural it reads one sentence at a time with a short pause after
 * each, rewrites technical terms so they are pronounced correctly, reads the
 * opening sentence a touch slower for emphasis, and picks the clearest
 * installed voice for the language unless the visitor chooses another. Pause and
 * resume are handled here (resuming restarts the current sentence), because
 * the native pause is unreliable in several browsers.
 */
@Injectable({ providedIn: 'root' })
export class NarrationService {
  private readonly engine = inject(SPEECH_ENGINE);
  private readonly player = inject(CLIP_PLAYER);
  private readonly storage = inject(DOCUMENT).defaultView?.localStorage;

  readonly supported = this.engine !== null || this.player !== null;
  readonly state = signal<NarrationState>('idle');
  /** Index of the sentence being read, or -1. */
  readonly sentence = signal(-1);

  private readonly i18n = inject(I18nService);
  private readonly installed = signal<readonly SpeechSynthesisVoice[]>([]);
  /** Installed voices for the current language, clearest first. */
  readonly voices = computed(() => rankVoices(this.installed(), this.i18n.lang()));
  /** Malayalam is recorded; English falls back to the browser's default voice. */
  readonly canSpeak = computed(() =>
    this.i18n.lang() === 'ml'
      ? this.player !== null || this.voices().length > 0
      : this.engine !== null,
  );
  /** The visitor's chosen voice (its voiceURI), or null for the best available. */
  readonly voiceId = signal<string | null>(this.read(VOICE_KEY));
  readonly pace = signal<Pace>(this.readPace());
  readonly voice = computed(
    () => this.voices().find((voice) => voice.voiceURI === this.voiceId()) ?? this.voices()[0],
  );

  private sentences: string[] = [];
  private index = 0;
  /** Bumped on every interruption, so callbacks from cancelled speech are ignored. */
  private run = 0;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const synth = this.engine?.synth;
    if (!synth) return;
    const load = () => this.installed.set(synth.getVoices());
    load();
    // Chrome and Edge load voices asynchronously.
    synth.addEventListener?.('voiceschanged', load);
  }

  /** Reads `text` aloud from the start, replacing anything currently being read. */
  play(text: string): void {
    if (!this.supported) return;
    this.interrupt();
    this.sentences = splitSentences(text);
    this.index = 0;
    if (!this.sentences.length) return this.finish();
    this.state.set('playing');
    this.speakCurrent();
  }

  pause(): void {
    if (this.state() !== 'playing') return;
    this.interrupt();
    this.state.set('paused');
  }

  /** Continues from the start of the sentence that was interrupted. */
  resume(): void {
    if (this.state() !== 'paused') return;
    this.state.set('playing');
    this.speakCurrent();
  }

  stop(): void {
    if (!this.supported) return;
    this.interrupt();
    this.finish();
  }

  setVoice(voiceURI: string | null): void {
    this.voiceId.set(voiceURI || null);
    this.write(VOICE_KEY, voiceURI || null);
    this.restartSentence();
  }

  setPace(pace: Pace): void {
    this.pace.set(pace);
    this.write(PACE_KEY, pace);
    this.restartSentence();
  }

  /** Applies a new voice or pace straight away by re-reading the current sentence. */
  private restartSentence(): void {
    if (this.state() !== 'playing') return;
    this.interrupt();
    this.speakCurrent();
  }

  private speakCurrent(): void {
    const text = this.sentences[this.index];
    if (text === undefined) return this.finish();

    const run = this.run;
    const next = () => {
      if (run !== this.run) return;
      this.index++;
      if (this.index >= this.sentences.length) return this.finish();
      this.timer = setTimeout(() => {
        if (run === this.run) this.speakCurrent();
      }, pauseAfter(text));
    };

    const clip = this.i18n.lang() === 'ml' ? NARRATION_CLIPS.get(text) : undefined;
    if (clip && this.player) return this.playClip(this.player, clip, next, run);

    const engine = this.engine;
    if (!engine) return this.finish();
    const utterance = engine.utter(this.i18n.lang() === 'en' ? toSpoken(text) : text);
    const voice = this.voice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? (this.i18n.lang() === 'ml' ? 'ml-IN' : 'en-IN');
    // The opening sentence is read slightly slower, which lends it weight.
    utterance.rate = rateFor(this.pace()) * (this.index === 0 ? 0.95 : 1);
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onend = next;
    utterance.onerror = (event) => {
      // "interrupted" and "canceled" come from our own cancel() calls.
      if (run !== this.run || event.error === 'interrupted' || event.error === 'canceled') return;
      this.finish();
    };

    this.sentence.set(this.index);
    if (engine.synth.paused) engine.synth.resume();
    engine.synth.speak(utterance);
  }

  private playClip(player: HTMLAudioElement, clip: string, next: () => void, run: number): void {
    const fail = () => {
      if (run === this.run) this.finish();
    };
    player.src = `audio/ml/${clip}`;
    // The clips are recorded at the natural pace; the choice scales around it.
    player.defaultPlaybackRate = player.playbackRate = rateFor(this.pace()) / rateFor('natural');
    player.onended = next;
    player.onerror = fail;
    this.sentence.set(this.index);
    void player.play()?.catch(fail);
  }

  private interrupt(): void {
    this.run++;
    clearTimeout(this.timer);
    this.engine?.synth.cancel();
    this.player?.pause();
  }

  private finish(): void {
    this.state.set('idle');
    this.sentence.set(-1);
  }

  private readPace(): Pace {
    const stored = this.read(PACE_KEY);
    return stored === 'relaxed' || stored === 'brisk' ? stored : 'natural';
  }

  private read(key: string): string | null {
    try {
      return this.storage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  private write(key: string, value: string | null): void {
    try {
      if (value === null) this.storage?.removeItem(key);
      else this.storage?.setItem(key, value);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies for this visit.
    }
  }
}
