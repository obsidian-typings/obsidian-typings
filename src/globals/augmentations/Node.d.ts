import type { NodeConstructor } from '../../obsidian/internals/constructors/NodeConstructor.d.ts';

export {};

declare global {
  /**
   * Augments the built-in {@link Node} interface.
   */
  interface Node {
    /**
     * The window whose constructors were used to create this node.
     * Usually the same as `win`, but can differ after the node is moved to another window.
     *
     * @official
     */
    constructorWin: Window;

    /**
     * The document this node belongs to, or the global document.
     *
     * @official
     */
    doc: Document;

    /**
     * The window object this node belongs to, or the global window.
     *
     * @official
     */
    win: Window;

    /**
     * Appends a text node to the node.
     *
     * @param val - The text to append.
     * @example
     * ```ts
     * const parent = createEl('p');
     * parent.createEl('strong', { text: 'foo' });
     * parent.appendText('bar');
     * console.log(parent); // <p><strong>foo</strong>bar</p>
     * ```
     * @official
     */
    appendText(val: string): void;

    /**
     * Create a `<div>` element and append it to this node.
     *
     * @param o - The options, or a CSS class to add.
     * @param callback - Called with the new element before it is appended.
     * @returns The created element.
     * @example
     * ```ts
     * document.body.createDiv({ text: 'foo' }, (div) => {
     *     div.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createDiv(o?: DomElementInfo | string, callback?: (el: HTMLDivElement) => void): HTMLDivElement;

    /**
     * Create an element and append it to this node.
     *
     * @typeParam K - The type of the element to create.
     * @param tag - The tag name of the element to create.
     * @param o - The options, or a CSS class to add.
     * @param callback - Called with the new element before it is appended.
     * @returns The created element.
     * @example
     * ```ts
     * document.body.createEl('p', { text: 'foo' }, (p) => {
     *     p.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createEl<K extends keyof HTMLElementTagNameMap>(
      tag: K,
      o?: DomElementInfo | string,
      callback?: (el: HTMLElementTagNameMap[K]) => void
    ): HTMLElementTagNameMap[K];

    /**
     * Create a `<span>` element and append it to this node.
     *
     * @param o - The options, or a CSS class to add.
     * @param callback - Called with the new element before it is appended.
     * @returns The created element.
     * @example
     * ```ts
     * document.body.createSpan({ text: 'foo' }, (span) => {
     *     span.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createSpan(o?: DomElementInfo | string, callback?: (el: HTMLSpanElement) => void): HTMLSpanElement;

    /**
     * Create an SVG element such as `<svg>`, `<circle>` or `<rect>` and append it to this node.
     *
     * @typeParam K - The type of the element to create.
     * @param tag - The tag name of the element to create.
     * @param o - The options, or a CSS class to add.
     * @param callback - Called with the new element before it is appended.
     * @returns The created element.
     * @example
     * ```ts
     * document.body.createSvg('svg', { cls: 'foo bar' }, (svg) => {
     *     svg.createSvg('circle');
     * });
     * ```
     * @official
     */
    createSvg<K extends keyof SVGElementTagNameMap>(
      tag: K,
      o?: string | SvgElementInfo,
      callback?: (el: SVGElementTagNameMap[K]) => void
    ): SVGElementTagNameMap[K];

    /**
     * Detaches the node from the DOM.
     *
     * @example
     * ```ts
     * const node = document.body.createEl('p');
     * console.log(document.body.contains(node)); // true
     * node.detach();
     * console.log(document.body.contains(node)); // false
     * ```
     * @official
     */
    detach(): void;

    /**
     * Removes all children of the node.
     *
     * @example
     * ```ts
     * const parent = createEl('p');
     * parent.createEl('strong');
     * console.log(parent.childNodes.length); // 1
     * parent.empty();
     * console.log(parent.childNodes.length); // 0
     * ```
     * @official
     */
    empty(): void;

    /**
     * Returns the index of a child node within this node's child nodes, or `-1` if it is not a child.
     *
     * @param other - The node to find.
     * @returns The index of the node or `-1` if the node is not found.
     * @official
     */
    indexOf(other: Node): number;

    /**
     * Inserts a node as a child of this node, right after the given child.
     *
     * @typeParam T - The type of the node to insert.
     * @param node - The node to insert.
     * @param child - The child to insert after, or `null` to insert at the start.
     * @returns The inserted node.
     * @example
     * ```ts
     * const parent = createEl('p');
     * const child1 = parent.createEl('strong', { text: '1' });
     * const child2 = parent.createEl('strong', { text: '2' });
     * const child3 = parent.createEl('strong', { text: '3' });
     * const newNode = createEl('em', { text: '4' });
     * parent.insertAfter(newNode, child2);
     * console.log(parent); // <p><strong>1</strong><strong>2</strong><em>4</em><strong>3</strong></p>
     * ```
     * @official
     */
    insertAfter<T extends Node>(node: T, child: Node | null): T;

    /**
     * Cross-window capable instanceof check, a drop-in replacement
     * for instanceof checks on DOM Nodes. Remember to also check
     * for nulls when necessary.
     *
     * @typeParam T - The type of the instance.
     * @param type - The type to check.
     * @returns `true` if the node is of the given type, `false` otherwise.
     * @example
     * ```ts
     * const node = createEl('p');
     * console.log(node.instanceOf(HTMLParagraphElement)); // true
     * console.log(node.instanceOf(HTMLSpanElement)); // false
     * ```
     * @official
     * @deprecated - Since 1.16.0. Use `instanceof` instead, which also works across windows.
     */
    instanceOf<T>(type: NodeConstructor<T>): this is T;

    /**
     * Replaces the children of this node with the given nodes, keeping existing children in place where possible.
     *
     * @param children - The new children, in order.
     * @example
     * ```ts
     * const parent = createEl('p');
     * const child1 = parent.createEl('strong', { text: '1' });
     * const child2 = parent.createEl('strong', { text: '2' });
     * const child3 = createEl('strong', { text: '3' });
     * parent.setChildrenInPlace([child1, child3]);
     * console.log(parent); // <p><strong>1</strong><strong>3</strong></p>
     * ```
     * @official
     */
    setChildrenInPlace(children: Node[]): void;
  }
}
