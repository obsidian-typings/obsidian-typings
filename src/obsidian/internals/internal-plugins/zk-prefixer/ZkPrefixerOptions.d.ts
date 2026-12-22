/**
 * Configuration options for the unique note creator plugin.
 *
 * @public
 * @unofficial
 */
export interface ZkPrefixerOptions {
  /**
   * New unique notes are placed here; when unset, where the new file location option says.
   */
  folder?: string;

  /**
   * The prefix of the name of a unique note, in Moment.js syntax; `YYYYMMDDHHmm` when unset.
   *
   * @see {@link https://momentjs.com/docs/#/displaying/format/}.
   */
  format?: string;

  /**
   * Path to the file to use as a template.
   */
  template?: string;
}
