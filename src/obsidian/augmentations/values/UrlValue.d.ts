import type { getUrlValueConstructor } from '../../implementations/constructors/augmentations/values/getUrlValueConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * {@link Value} wrapping an external link.
   *
   * @since 1.10.0
   */
  interface UrlValue extends StringValue {
    /**
     * The display value of the link, or `null` if none. Usually a {@link StringValue}, but `link()` in a Bases formula accepts any {@link Value}.
     *
     * @unofficial
     */
    display: null | Value;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getUrlValueConstructor} from `obsidian-typings/implementations`.
     *
     * @param value - The value.
     * @param display - The display value, or `null` if none. Obsidian renders it in place of the link text.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor5__?(value: string, display?: null | Value): this;
  }
}
