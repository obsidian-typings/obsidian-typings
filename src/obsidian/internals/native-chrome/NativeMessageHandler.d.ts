/**
 * Posts messages to the native side of the mobile app.
 *
 * @public
 * @unofficial
 */
export interface NativeMessageHandler {
  /**
   * Post a message.
   *
   * @param message - The message.
   */
  postMessage(message: unknown): void;
}
