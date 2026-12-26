/**
 * A vault the left mobile drawer offers to open.
 *
 * @public
 * @unofficial
 */
export interface MobileVault {
  /** The location of the vault, which identifies it. */
  location: string;

  /** The name of the vault. It ends with `(iCloud)` when the vault is there. */
  name: string;
}
