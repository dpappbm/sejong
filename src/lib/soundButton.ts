// The play button of a Korean text: its attributes, shared by src/components/shared/SoundButton.astro and the buttons
// made in the browser (src/scripts/sound.ts).
import type { Sound } from './sound';

export const SOUND_BUTTON_TITLE = 'Meghallgatás (gépi hang)';

/** The attributes of the button; "data-without" is left out if every voice says the text right. */
export const soundButtonAttributes = (sound: Sound, text: string) => ({
  class: 'sound-button',
  type: 'button' as const,
  'data-sound': sound.id,
  'data-without': sound.without.join(' ') || undefined,
  'aria-label': `Meghallgatás: ${text}`,
  title: SOUND_BUTTON_TITLE,
});
