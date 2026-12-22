/**
 * A promise with its settling functions, kept while the Sync connection waits for a server message.
 *
 * @typeParam T - The type of the awaited value.
 *
 * @public
 * @unofficial
 */
export interface SyncDeferred<T> {
  /** The promise. */
  promise: Promise<T>;

  /**
   * Reject the promise.
   *
   * @param reason - The reason.
   */
  reject(reason?: unknown): void;

  /**
   * Resolve the promise.
   *
   * @param value - The value.
   */
  resolve(value: T): void;
}
