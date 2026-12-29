import { TestBed } from '@angular/core/testing';
import { PointerGlow } from './pointer-glow';

describe('PointerGlow', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  function setup(canHover: boolean) {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: canHover, media: query }));
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0);
      return 1;
    });
    const card = document.createElement('article');
    card.style.setProperty('--glow-card', '1');
    card.innerHTML = '<p>Text</p>';
    document.body.append(card);
    card.getBoundingClientRect = () => ({ left: 100, top: 50 }) as DOMRect;
    const fixture = TestBed.createComponent(PointerGlow);
    fixture.detectChanges();
    TestBed.tick();
    const move = (pointerType: string) => {
      const event = new MouseEvent('pointermove', { bubbles: true, clientX: 160, clientY: 80 });
      Object.defineProperty(event, 'pointerType', { value: pointerType });
      card.querySelector('p')!.dispatchEvent(event);
    };
    return { fixture, card, move };
  }

  it('lights the card under a mouse pointer, relative to the card', () => {
    const { card, move } = setup(true);
    move('mouse');
    expect(card.style.getPropertyValue('--mx')).toBe('60px');
    expect(card.style.getPropertyValue('--my')).toBe('30px');
  });

  it('ignores touch, devices that cannot hover, and stops listening when destroyed', () => {
    const touch = setup(true);
    touch.move('touch');
    expect(touch.card.style.getPropertyValue('--mx')).toBe('');
    touch.fixture.destroy();
    touch.move('mouse');
    expect(touch.card.style.getPropertyValue('--mx')).toBe('');

    document.body.innerHTML = '';
    const noHover = setup(false);
    noHover.move('mouse');
    expect(noHover.card.style.getPropertyValue('--mx')).toBe('');
  });
});
