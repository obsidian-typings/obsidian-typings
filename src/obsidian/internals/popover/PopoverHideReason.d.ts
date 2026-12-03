import type { LiteralStringUnion } from '../LiteralStringUnion.d.ts';

/**
 * Why a popover was hidden.
 *
 * @public
 * @unofficial
 */
export type PopoverHideReason = LiteralStringUnion<'cancel' | 'dismiss'>;
