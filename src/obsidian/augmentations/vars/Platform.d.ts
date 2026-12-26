import type { PlatformEx } from '../../internals/PlatformEx.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Information about the current platform.
   *
   * @official
   * @since 0.12.2
   * @deprecated - Added only for typing purposes. Use {@link obsidian#Platform} instead.
   */
  const Platform__: PlatformEx;
}
