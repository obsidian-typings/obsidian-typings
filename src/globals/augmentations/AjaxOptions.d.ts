export {};

declare global {
  /**
   * Options for an {@link ajax} request.
   */
  interface AjaxOptions {
    /**
     * The request body. Objects are sent as JSON.
     *
     * @official
     */
    data?: ArrayBuffer | object | string;

    /**
     * The headers of the AJAX request.
     *
     * @official
     */
    headers?: Record<string, string>;

    /**
     * The HTTP method. Defaults to `'GET'`.
     *
     * @official
     */
    method?: 'GET' | 'POST';

    /**
     * Set to the underlying `XMLHttpRequest` once the request is sent.
     *
     * @official
     */
    req?: XMLHttpRequest;

    /**
     * The URL of the AJAX request.
     *
     * @official
     */
    url: string;

    /**
     * Whether to send credentials.
     * Defaults to `true` if `data` is set, `false` otherwise.
     *
     * @official
     */
    withCredentials?: boolean;

    /**
     * Called when the request fails or completes with any other status code.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link error} instead.
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by official API for declaration merging.
    error__?(error: any, req: XMLHttpRequest): any;

    /**
     * Called when the request completes with a status code from 200 to 399.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link success} instead.
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by official API for declaration merging.
    success__?(response: any, req: XMLHttpRequest): any;
  }
}
