// The play buttons of the Korean texts and the voice menu. One Audio object plays everything, and a file is loaded only
// when its button is pressed. The menu persists through page changes, the buttons are swapped with the page.
import type { Sound } from '../lib/sound';
import { SOUND_BUTTON_TITLE, soundButtonAttributes } from '../lib/soundButton';

const VOICE_KEY = 'kg-voice';

const audio = new Audio();
/** Missing when the site was built without sound files. */
const voiceSelect = document.getElementById('voice-select') as HTMLSelectElement | null;
/** The button being played. */
let playing: HTMLButtonElement | null = null;

function stop(): void {
  audio.pause();
  if (playing) {
    playing.classList.remove('playing');
    playing.removeAttribute('aria-pressed');
  }
  playing = null;
}

function fail(button: HTMLButtonElement): void {
  if (playing === button) stop();
  button.classList.add('failed');
  button.title = 'A hang most nem tölthető be';
}

function play(button: HTMLButtonElement): void {
  stop();
  if (!voiceSelect) return;
  playing = button;
  button.classList.remove('failed');
  button.title = SOUND_BUTTON_TITLE;
  button.classList.add('playing');
  button.setAttribute('aria-pressed', 'true');
  audio.src = `${document.body.dataset.base ?? ''}/audio/${voiceSelect.value}/${button.dataset.sound}.mp3`;
  audio.play().catch((error: DOMException) => {
    // AbortError: stopped or replaced by another text before it could start
    if (error.name !== 'AbortError') fail(button);
  });
}

/** Whether the chosen voice says the text of the button wrong. */
const isExcluded = (button: HTMLElement) => !!button.dataset.without?.split(' ').includes(voiceSelect?.value ?? '');

/** A text that the chosen voice says wrong has no button. */
function hideExcluded(): void {
  document.querySelectorAll<HTMLElement>('.sound-button[data-without]').forEach(button => {
    button.hidden = isExcluded(button);
  });
}

/** A play button made in the browser (the flash-card questions), like the buttons of the page. */
export function createSoundButton(sound: Sound, text: string): HTMLButtonElement {
  const button = document.createElement('button');
  for (const [name, value] of Object.entries(soundButtonAttributes(sound, text)))
    if (value !== undefined) button.setAttribute(name, value);
  button.hidden = isExcluded(button);
  return button;
}

audio.addEventListener('ended', stop);
audio.addEventListener('error', () => {
  if (playing) fail(playing);
});

document.addEventListener('click', event => {
  const button = (event.target as Element).closest<HTMLButtonElement>('.sound-button');
  if (!button) return;
  if (button === playing) stop();
  else play(button);
});

if (voiceSelect) {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(VOICE_KEY);
  } catch {
    // Storage blocked: the first voice is used.
  }
  if (Array.from(voiceSelect.options).some(option => option.value === saved)) voiceSelect.value = saved!;
  voiceSelect.addEventListener('change', () => {
    try {
      localStorage.setItem(VOICE_KEY, voiceSelect.value);
    } catch {
      // Storage blocked: the choice lasts until the page is left.
    }
    stop();
    hideExcluded();
  });
}

document.addEventListener('astro:before-swap', stop);
document.addEventListener('astro:page-load', hideExcluded);
