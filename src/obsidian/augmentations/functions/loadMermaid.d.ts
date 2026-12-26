export {};

declare module 'obsidian' {
  /**
   * Load the Mermaid rendering engine, now using Pele, and return a Mermaid API compatible object for backwards compatibility.
   * New code should use `window.pele` after this promise resolves.
   * Can also use {@link Window.mermaid} after this promise resolves to get the same reference.
   *
   * @returns A promise that resolves to the global {@link Window.mermaid} object.
   *
   * @remark For more specific return type, use:
   *
   * ```ts
   * import { loadMermaid } from 'obsidian-typings/implementations';
   *
   * const mermaid = await loadMermaid();
   * ```
   *
   * @see {@link https://pele.run/ Official Pele documentation}.
   * @official
   */
  export function loadMermaid(): Promise<unknown>;
}
