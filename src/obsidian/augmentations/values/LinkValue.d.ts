import type { getLinkValueConstructor } from '../../implementations/constructors/augmentations/values/getLinkValueConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * {@link Value} wrapping an internal wikilink.
   *
   * @since 1.10.0
   */
  interface LinkValue extends StringValue {
    /**
     * Reference to the app instance.
     *
     * @unofficial
     */
    app: App;

    /**
     * The display value of the link, or `null` if none. Usually a {@link StringValue}, but `link()` and `asLink()` in a Bases formula accept any {@link Value}.
     *
     * @unofficial
     */
    display: null | Value;

    /**
     * The cached target file, or `null` before resolution or when the link cannot be resolved.
     *
     * @unofficial
     */
    resolvedFile: null | TFile;

    /**
     * The resolution-cache tick, initially -1 and updated when the link is resolved.
     *
     * @unofficial
     */
    resolvedTick: number;

    /**
     * The source path the link is resolved relative to.
     *
     * @unofficial
     */
    sourcePath: string;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getLinkValueConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app instance.
     * @param value - The link path, without the brackets.
     * @param sourcePath - The path of the note the link is resolved relative to.
     * @param display - The display value, or `null` if none. Obsidian renders it in place of the link text.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor5__?(app: App, value: string, sourcePath: string, display?: null | Value): this;

    /**
     * Resolves the link to its target file.
     *
     * @returns The target file, or `null` if it cannot be resolved.
     * @unofficial
     */
    resolve(): null | TFile;

    /**
     * Resolve the link with its subpath.
     *
     * @returns The path and the lowercase subpath, or `null`.
     * @unofficial
     */
    resolveTarget(): null | string;
  }

  namespace LinkValue {
    /**
     * Create a new {@link obsidian#LinkValue} from a link reference in the metadata cache.
     *
     * @param app - The app instance.
     * @param sourcePath - The path of the note that holds the reference.
     * @param reference - The link reference.
     * @returns The new {@link obsidian#LinkValue}.
     * @unofficial
     */
    function fromReference(app: App, sourcePath: string, reference: Reference): LinkValue;

    /**
     * Create a new {@link obsidian#LinkValue} from wikilink syntax.
     *
     * @param app - The app instance.
     * @param input - The wikilink, including the brackets.
     * @param sourcePath - The path of the file containing the link, used to resolve relative links.
     * @returns The link, or `null` if `input` does not start with `[[` and end with `]]`.
     *
     * @example
     * ```typescript
     * parseFromString("[[Welcome|Example Link]]")
     * ```
     *
     * @official
     * @since 1.10.0
     * @deprecated - Added only for typing purposes. Use {@link LinkValue.parseFromString} instead.
     */
    function parseFromString__(app: App, input: string, sourcePath: string): LinkValue | null;
  }
}
