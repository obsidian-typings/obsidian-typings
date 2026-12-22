/**
 * Undo history of the inline title of a Markdown view.
 *
 * @public
 * @unofficial
 */
export interface InlineTitleHistory {
  /** Whether an undo or a redo is being written to the title, which is then not recorded. */
  applying: boolean;

  /** Whether the last recorded edit belongs to a running composition. */
  composing: boolean;

  /** The title element. */
  el: HTMLElement;

  /** Position of the shown text in {@link InlineTitleHistory.texts}. */
  index: number;

  /** Time of the last recorded edit, in milliseconds since the epoch. Edits that follow each other quickly share one entry. */
  lastEdit: number;

  /** The recorded texts, oldest first. */
  texts: string[];

  /**
   * Check whether a step can be taken.
   *
   * @param step - The step.
   * @returns Whether the history holds a text in that direction.
   */
  can(step: 'redo' | 'undo'): boolean;

  /**
   * Constructor.
   *
   * @param el - The title element.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(el: HTMLElement): this;

  /** End the running composition. */
  endComposition(): void;

  /**
   * Record the text the title holds now.
   *
   * @param $event - The event of the edit.
   */
  record($event: Event): void;

  /** Forget every recorded text and start from the one the title holds now. */
  restart(): void;

  /**
   * Take a step and write its text to the title.
   *
   * @param step - The step.
   */
  run(step: 'redo' | 'undo'): void;
}
