/**
 * A password of a Publish site, as the dialog lists it.
 *
 * @public
 * @unofficial
 */
export interface PublishPassword {
  /** The nickname of the password; empty when there is none. */
  name: string;

  /** When the password was added, in milliseconds since the epoch. */
  ts: number;
}
