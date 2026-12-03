import type { PeleModule } from '../../../pele/internals/PeleModule.d.ts';

export {};

declare global {
  /**
   * Pele library for rendering Mermaid diagrams.
   *
   * Not loaded at startup: unset until {@link obsidian#loadMermaid} (or a note with a diagram) has loaded it.
   *
   * @unofficial
   */
  var pele: PeleModule | undefined;
}
