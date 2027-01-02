import type { DisplayValueComponent } from 'obsidian';

import { Setting } from 'obsidian';

import type { ExtractConstructor } from '../../../../../internals/constructors/ExtractConstructor.d.ts';

/**
 * Get the {@link obsidian#DisplayValueComponent} constructor.
 *
 * The app does not export the class, so the constructor is read off a component of a throwaway {@link obsidian#Setting}
 * that is never put in the page.
 *
 * @returns The {@link obsidian#DisplayValueComponent} constructor.
 *
 * @public
 * @unofficial
 */
export function getDisplayValueComponentConstructor(): ExtractConstructor<DisplayValueComponent> {
  let displayValueComponent: DisplayValueComponent | undefined;
  new Setting(createDiv()).addDisplayValue((component) => {
    displayValueComponent = component;
  });
  if (!displayValueComponent) {
    throw new Error('The setting did not create a display value component.');
  }
  return displayValueComponent.constructor as ExtractConstructor<DisplayValueComponent>;
}
