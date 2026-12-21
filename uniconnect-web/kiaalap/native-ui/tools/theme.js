//solo blanco y negro
import { grid, card, field, muted, form } from './core.js';

export function theme({ content }) {
  const prefs = window.legacyPreferences;

  const editor = form(
    [
      grid(
        field('Appearance', 'mode', prefs.mode, [
          ['light', 'Light'],
          ['dark', 'Dark'],
        ])
      )
    ],
    'Save changes',
    (data) => {
      prefs.setMode(data.mode);
      location.reload();
    }
  );

  content.append(
    card(
      'Display preferences',
      muted('Choose between light and dark appearance.'),
      editor
    )
  );
}
