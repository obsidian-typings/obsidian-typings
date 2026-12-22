/**
 * The exponential delay Sync keeps between attempts to connect to its server.
 *
 * @public
 * @unofficial
 */
export interface SyncBackoff {
  /** The delay of the first failure, in milliseconds. It doubles with each further failure. */
  base: number;

  /** The number of failures since the last success. */
  count: number;

  /** Whether the delay is randomized between half and one and a half times its value. */
  jitter: boolean;

  /** The longest delay, in milliseconds. */
  max: number;

  /** The shortest delay, in milliseconds. */
  min: number;

  /** When the next attempt is allowed, in milliseconds since the epoch. */
  nextTs: number;

  /** Record a failure and delay the next attempt. */
  fail(): void;

  /**
   * Get when the next attempt is allowed.
   *
   * @returns The time, in milliseconds since the epoch.
   */
  getNextTs(): number;

  /**
   * Compute the delay for the current number of failures.
   *
   * @returns The delay, in milliseconds.
   */
  getTimeout(): number;

  /**
   * Check whether the next attempt is allowed now.
   *
   * @returns Whether it is.
   */
  isReady(): boolean;

  /** Record a success and reset the number of failures. */
  success(): void;
}
