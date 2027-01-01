import type { SerializedWorkspaceNode } from '../SerializedWorkspaceNode.d.ts';
import type { SerializedWorkspaceLeftRibbon } from './SerializedWorkspaceLeftRibbon.d.ts';

/**
 * Serialized representation of the full workspace layout and state.
 *
 * @public
 * @unofficial
 */
export interface SerializedWorkspace {
  /**
   * Last active leaf.
   */
  active: string;

  /**
   * Last opened files.
   */
  lastOpenFiles: string[];

  /**
   * Left opened leaf.
   */
  left: SerializedWorkspaceNode;

  /**
   * Left ribbon.
   */
  leftRibbon: SerializedWorkspaceLeftRibbon;

  /**
   * Main (center) workspace leaf.
   */
  main: SerializedWorkspaceNode;

  /**
   * Right opened leaf.
   */
  right: SerializedWorkspaceNode;
}
