/**
 * An icon as the native mobile interface takes it. It has a symbol, or an image when no native symbol matches the icon.
 *
 * @public
 * @unofficial
 */
export interface NativeIcon {
  /** The icon drawn as a PNG image, encoded in Base64. It is missing until the icon has been drawn. */
  image?: string;

  /** Whether to mirror the icon, for a right-to-left language. */
  mirror?: boolean;

  /** The name of the native symbol, from SF Symbols on iOS and from Material Symbols on Android. */
  symbol?: string;
}
