import type { PromiseWithResolvers } from '../../collections/PromiseWithResolvers.d.ts';
import type { PromisedQueue } from '../../PromisedQueue.d.ts';
import type { SyncEncryptionProvider } from './SyncEncryptionProvider.d.ts';
import type { SyncHistory } from './SyncHistory.d.ts';
import type { SyncHistoryItem } from './SyncHistoryItem.d.ts';
import type { SyncJustPushedFile } from './SyncJustPushedFile.d.ts';
import type { SyncPushedFile } from './SyncPushedFile.d.ts';
import type { SyncUsage } from './SyncUsage.d.ts';

/**
 * The WebSocket connection to the Sync server.
 *
 * @public
 * @unofficial
 */
export interface SyncServer {
  /** The pending wait for a binary message. */
  dataPromise?: null | PromiseWithResolvers<ArrayBuffer>;

  /** The binary messages that arrived before something waited for them. */
  dataQueue: ArrayBuffer[];

  /** The encryption of the remote vault. */
  encryptionProvider: SyncEncryptionProvider;

  /** The timer that pings the server and drops a silent connection. */
  heartbeat?: null | number;

  /** The last change this device pushed, until the server echoes it. */
  justPushed: null | SyncJustPushedFile;

  /** When the last message arrived, in milliseconds since the epoch. */
  lastMessageTs: number;

  /** When the last transfer started, in milliseconds since the epoch. */
  lastNetworkRequestTs: number;

  /** Runs the handling of server announcements one at a time. */
  notifyQueue: PromisedQueue;

  /** Called when an open connection closes. */
  onDisconnect: (() => void) | null;

  /** The largest file the server accepts, in bytes. */
  perFileMax: number;

  /** Runs the requests one at a time. */
  queue: PromisedQueue;

  /** The pending wait for a response. */
  responsePromise?: null | PromiseWithResolvers<unknown>;

  /** The socket, `null` when there is no connection. */
  socket: null | WebSocket;

  /** The id of the current user, `-1` before the connection is made. */
  userId: number;

  /**
   * Connect to the server and log in. Does nothing when a connection exists.
   *
   * @param url - The server URL. Only hosts under `obsidian.md` are accepted.
   * @param token - The account token.
   * @param vaultId - The remote vault id.
   * @param version - The last server version this device knows.
   * @param isInitial - Whether this is the initial sync.
   * @param deviceName - The name of this device.
   * @param onReady - Called with the current server version once the server reports that it is ready.
   * @param onPush - Called for each change the server announces.
   * @returns A promise that resolves when the login succeeds.
   */
  connect(url: string, token: string, vaultId: string, version: number, isInitial: boolean, deviceName: string, onReady: (version: number) => void, onPush: (file: SyncPushedFile) => void): Promise<void>;

  /**
   * Wait for the next binary message.
   *
   * @returns The message.
   */
  dataResponse(): Promise<ArrayBuffer>;

  /** Close the connection and reject the pending waits. */
  disconnect(): void;

  /**
   * Get the socket. Throws when there is no connection.
   *
   * @returns The socket.
   */
  getSocket(): WebSocket;

  /**
   * Get the names of the users of the remote vault.
   *
   * @returns The names, keyed by user id.
   */
  getUsernames(): Promise<Record<string, string>>;

  /**
   * Check whether there is a socket, connected or not.
   *
   * @returns Whether there is.
   */
  hasConnection(): boolean;

  /**
   * Check whether the socket is open.
   *
   * @returns Whether it is, `null` when there is no socket.
   */
  isConnected(): boolean | null;

  /**
   * Check whether the socket is connecting.
   *
   * @returns Whether it is, `null` when there is no socket.
   */
  isConnecting(): boolean | null;

  /**
   * List the deleted files that can be restored.
   *
   * @returns The deleted files, oldest first.
   */
  listDeleted(): Promise<SyncHistoryItem[]>;

  /**
   * Get a page of the history of a file.
   *
   * @param path - The vault path.
   * @param lastUid - The version to continue after, `null` for the first page.
   * @returns The page.
   */
  listHistory(path: string, lastUid: null | number): Promise<SyncHistory>;

  /**
   * Handle a server message.
   *
   * @param $event - The message event.
   */
  onMessage($event: MessageEvent): void;

  /**
   * Called for each change the server announces. Set by {@link SyncServer.connect}.
   *
   * @param file - The change.
   */
  onPush?(file: SyncPushedFile): void;

  /**
   * Called when the server reports that it is ready. Set by {@link SyncServer.connect}.
   *
   * @param version - The current server version.
   */
  onReady?(version: number): void;

  /**
   * Decrypt a change the server announces and hand it to {@link SyncServer.onPush}.
   *
   * @param file - The change, with its path and hash encrypted.
   */
  onServerPush(file: SyncPushedFile): void;

  /**
   * Download a version of a file.
   *
   * @param uid - The server version.
   * @returns The contents, `null` when the version is a deletion.
   */
  pull(uid: number): Promise<ArrayBuffer | null>;

  /**
   * Send the `purge` request for the remote vault.
   *
   * @returns The server response.
   */
  purge(): Promise<unknown>;

  /**
   * Upload a change.
   *
   * @param path - The vault path.
   * @param previousPath - The path before a rename, empty or `null` when there was none.
   * @param isFolder - Whether the entry is a folder.
   * @param isDeleted - Whether the entry was deleted.
   * @param ctime - The creation time, in milliseconds since the epoch.
   * @param mtime - The modification time, in milliseconds since the epoch.
   * @param hash - The content hash.
   * @param data - The contents, `null` for a folder and a deletion.
   * @returns A promise that resolves when the server has accepted the change.
   */
  push(path: string, previousPath: null | string, isFolder: boolean, isDeleted: boolean, ctime: number, mtime: number, hash: string, data: ArrayBuffer | null): Promise<void>;

  /**
   * Send a request and wait for its response. A timeout closes the connection.
   *
   * @param message - The request.
   * @param timeout - The timeout in milliseconds, one minute when omitted.
   * @returns The response.
   */
  request(message: object, timeout?: number): Promise<unknown>;

  /**
   * Wait for the next response.
   *
   * @returns The response.
   */
  response(): Promise<unknown>;

  /**
   * Ask the server to restore a version of a file.
   *
   * @param uid - The server version.
   * @returns The server response.
   */
  restore(uid: number): Promise<unknown>;

  /**
   * Send a message as JSON.
   *
   * @param message - The message.
   */
  send(message: object): void;

  /**
   * Send a binary message.
   *
   * @param data - The data.
   */
  sendBinary(data: ArrayBuffer | ArrayBufferView): void;

  /**
   * Get the storage usage.
   *
   * @returns The usage.
   */
  size(): Promise<SyncUsage>;
}
