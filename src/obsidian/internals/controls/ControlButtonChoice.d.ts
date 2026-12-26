import type { IconName } from 'obsidian';

import type { ControlButton } from './ControlButton.d.ts';

/**
 * One of the choices a control button offers in its list, as {@link ControlButton.options} holds them.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonChoice {
  /** The icon of the choice. */
  icon?: IconName;

  /** The id of the choice, which the button is given when it is picked. */
  id: string;

  /** The number of the section the choice is in. Left out for the first section. */
  section?: number;

  /** Whether the choice is the selected one. */
  selected?: boolean;

  /** The text under the title. */
  subtitle?: string;

  /** The title of the choice. */
  title: string;
}
