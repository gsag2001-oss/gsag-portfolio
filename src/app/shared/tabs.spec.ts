import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Tabs } from './tabs';

@Component({
  imports: [Tabs],
  template: `<app-tabs label="Topics" idPrefix="t" [tabs]="tabs" [(selected)]="selected" />`,
})
class Host {
  readonly tabs = [
    { id: 'a', label: 'Alpha' },
    { id: 'b', label: 'Beta' },
    { id: 'c', label: 'Gamma' },
  ];
  readonly selected = signal('a');
}

describe('Tabs', () => {
  function render() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const tabs = () => [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[role="tab"]'),
    ];
    return { fixture, tabs };
  }

  it('renders a tablist with one selected, focusable tab', () => {
    const { tabs } = render();
    expect(tabs().map((tab) => tab.getAttribute('aria-selected'))).toEqual([
      'true',
      'false',
      'false',
    ]);
    expect(tabs().map((tab) => tab.tabIndex)).toEqual([0, -1, -1]);
    expect(tabs()[0].getAttribute('aria-controls')).toBe('t-panel');
  });

  it('moves selection with arrow keys, wrapping, and Home/End', () => {
    const { fixture, tabs } = render();
    const press = (key: string) => {
      document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      fixture.detectChanges();
    };
    tabs()[0].focus();
    press('ArrowLeft');
    expect(fixture.componentInstance.selected()).toBe('c');
    expect(document.activeElement).toBe(tabs()[2]);
    press('ArrowRight');
    expect(fixture.componentInstance.selected()).toBe('a');
    press('End');
    expect(fixture.componentInstance.selected()).toBe('c');
    press('Home');
    expect(fixture.componentInstance.selected()).toBe('a');
  });
});
