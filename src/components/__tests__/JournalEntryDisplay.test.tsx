import { describe, it, expect } from 'vitest';
import { render } from '@solidjs/testing-library';
import JournalEntryDisplay from '../JournalEntryDisplay';
import type { JournalEntry } from '../../lib/validation/schemas';

const show = (content: string) =>
  render(() => (
    <JournalEntryDisplay entry={{ content, date: '2026-01-01' } as unknown as JournalEntry} />
  )).container.querySelector('.entry-content')!;

describe('JournalEntryDisplay', () => {
  it('shows the text exactly as it was written', () => {
    const text = `It's 5 < 6 & "fine", only = once`;
    expect(show(text).textContent!.trim()).toBe(text);
  });

  it('shows HTML as text and never creates elements from it', () => {
    const text = '<img src=x onerror=alert(1)><script>alert(1)</script>';
    const el = show(text);
    expect(el.textContent!.trim()).toBe(text);
    expect(el.children.length).toBe(0);
  });
});
