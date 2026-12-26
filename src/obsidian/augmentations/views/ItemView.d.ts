import type { ExtractConstructor } from '../../internals/constructors/ExtractConstructor.d.ts';
import type { ControlButtonGroup } from '../../internals/controls/ControlButtonGroup.d.ts';
import type { NavActions } from '../../internals/controls/NavActions.d.ts';
import type { ViewHeaderButton } from '../../internals/controls/ViewHeaderButton.d.ts';
import type { Draggable } from '../../internals/drag-manager/Draggable.d.ts';
import type { DropResult } from '../../internals/drag-manager/DropResult.d.ts';
import type { HeaderDom } from '../../internals/internal-plugins/backlink/HeaderDom.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A view with a header and a content area. Most custom views should extend this class.
   *
   * @since 0.9.7
   */
  interface ItemView extends View {
    /**
     * The actions of the view. The "More options" menu shows those that have no visible button.
     *
     * @unofficial
     */
    _navActions: NavActions;

    /**
     * Container of actions for the view.
     *
     * @unofficial
     */
    actionsEl: HTMLElement;

    /**
     * Back button element for changing view history.
     *
     * @unofficial
     */
    backButtonEl: HTMLButtonElement;

    /**
     * Whether the view may be dropped anywhere in workspace.
     *
     * @unofficial
     */
    canDropAnywhere: boolean;

    /**
     * The element for the content of the view, below the view header.
     * Add your content as children of this element.
     *
     * @official
     */
    contentEl: HTMLElement;

    /**
     * Forward button element for changing view history.
     *
     * @unofficial
     */
    forwardButtonEl: HTMLButtonElement;

    /**
     * The buttons in the header.
     *
     * @unofficial
     */
    headerButtons: ControlButtonGroup;

    /**
     * Header bar container of view.
     *
     * @unofficial
     */
    headerEl: HTMLElement;

    /**
     * Icon element for the view (for dragging).
     *
     * @unofficial
     */
    iconEl: HTMLElement;

    /**
     * Toggle button for the left sidebar, shown on mobile. `null` on desktop.
     *
     * @unofficial
     */
    leftSidebarToggleEl: HTMLElement | null;

    /**
     * The "More options" button.
     *
     * @unofficial
     */
    moreButton: ViewHeaderButton;

    /**
     * Anchor button for revealing more view actions.
     *
     * @unofficial
     */
    moreOptionsButtonEl: HTMLAnchorElement;

    /**
     * Container for the title of the view.
     *
     * @unofficial
     */
    titleContainerEl: HTMLElement;

    /**
     * Title element for the view.
     *
     * @unofficial
     */
    titleEl: HTMLElement;

    /**
     * Title of the parent.
     *
     * @remark Used for breadcrumbs rendering.
     * @unofficial
     */
    titleParentEl: HTMLElement;

    /**
     * Create a button in the header.
     *
     * @param icon - The icon.
     * @param title - The title.
     * @param callback - Called when the button is clicked.
     * @param isMore - Whether it is the "More options" button.
     * @returns The button.
     * @unofficial
     */
    _createActionButton(icon: IconName, title: string, callback: (($event: MouseEvent) => unknown) | null, isMore?: boolean): ViewHeaderButton;

    /**
     * Redraw the actions of the view.
     *
     * @unofficial
     */
    _updateActions(): void;

    /**
     * Add an action to the item view.
     *
     * @param icon - The icon of the action.
     * @param title - The title, shown in a tooltip.
     * @param callback - The callback to call when the action is clicked.
     * @returns The DOM element of the action.
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<ItemView\>}.
     * @example
     * ```ts
     * const action = itemView.addAction('dice', 'foo', () => {
     *     console.log('bar');
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    addAction(icon: IconName, title: string, callback: (evt: MouseEvent) => unknown): HTMLElement;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<ItemView\>}.
     *
     * @param leaf - The workspace leaf to create the item view in.
     * @returns The item view instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(leaf: WorkspaceLeaf): this;

    /**
     * Create the navigation header of the view.
     *
     * @returns The navigation header.
     * @unofficial
     */
    createNavHeader(): HeaderDom;

    /**
     * Handle a drop event on this view.
     *
     * @param $event - The drag event.
     * @param draggable - The draggable object being dropped.
     * @param isOver - Whether the draggable is over the view.
     * @returns The drop result, or `null` if the drop was not handled.
     * @unofficial
     */
    handleDrop($event: DragEvent, draggable: Draggable, isOver: boolean): DropResult | null;

    /**
     * Handle a linked group change event.
     *
     * @unofficial
     */
    onGroupChange(): void;

    /**
     * Handle the 'more options' context menu event.
     *
     * @param e - The context menu event.
     * @unofficial
     */
    onMoreOptionsMenu(e: unknown): void;

    /**
     * Tell the native interface that the "More options" menu changed.
     *
     * @unofficial
     */
    updateMoreOptionsVersion(): void;

    /**
     * Update the state of the back/forward navigation buttons.
     *
     * @unofficial
     */
    updateNavButtons(): void;
  }
}
