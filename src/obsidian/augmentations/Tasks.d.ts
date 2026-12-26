import type { getTasksConstructor } from '../implementations/constructors/augmentations/getTasksConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A collection of tasks to wait for, such as cleanup work before the app quits.
   *
   * @since 0.10.2
   */
  interface Tasks {
    /**
     * Add a task.
     *
     * @param callback - A function that starts the task and returns its promise. It is called immediately.
     * @official
     * @since 0.10.2
     */
    add(callback: () => Promise<unknown>): void;

    /**
     * Add a promise to wait for.
     *
     * @param promise - The promise to add.
     * @official
     * @since 0.10.2
     */
    addPromise(promise: Promise<unknown>): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getTasksConstructor} from `obsidian-typings/implementations`.
     *
     * @returns The new instance.
     * @remark Constructor is `null`. See {@link https://forum.obsidian.md/t/api-bug-tasks-class/98993}.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(): this;

    /**
     * Check if there are no tasks.
     *
     * @returns Whether the tasks are empty.
     * @official
     * @since 0.10.2
     */
    isEmpty(): boolean;

    /**
     * Get a promise that resolves when all tasks have completed.
     *
     * @returns The promise.
     * @official
     * @since 0.10.2
     */
    promise(): Promise<unknown>;
  }
}
