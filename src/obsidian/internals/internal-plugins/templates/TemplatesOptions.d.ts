/**
 * Configuration options for the templates plugin.
 *
 * @public
 * @unofficial
 */
export interface TemplatesOptions {
  /**
   * The format `{{date}}` and the "Insert current date" command use, in Moment.js syntax; `YYYY-MM-DD` when unset.
   *
   * @see {@link https://momentjs.com/docs/#/displaying/format/}.
   */
  dateFormat?: string;

  /**
   * The folder the templates are in.
   */
  folder?: string;

  /**
   * The format `{{time}}` and the "Insert current time" command use, in Moment.js syntax; `HH:mm` when unset.
   *
   * @see {@link https://momentjs.com/docs/#/displaying/format/}.
   */
  timeFormat?: string;
}
