import type { SettingTab } from 'obsidian';

import type { SettingTabOption } from './SettingTabOption.d.ts';

/**
 * The "Files and links" setting tab.
 *
 * @public
 * @unofficial
 */
export interface FilesAndLinksSettingTab extends SettingTab {
  /** The choices for the attachments of a deleted note. */
  deleteAttachmentsOption: SettingTabOption<'always' | 'ask' | 'never'>[];

  /** The choices for where a deleted file goes. */
  deleteOption: SettingTabOption<'local' | 'none' | 'system'>[];

  /** The choices for the folder of a new attachment. */
  newAttachmentLocationOptions: SettingTabOption<'current' | 'folder' | 'root' | 'subfolder'>[];

  /** The choices for the path in a new link. */
  newLinkFormatOptions: SettingTabOption<'absolute' | 'relative' | 'shortest'>[];

  /** The choices for the folder of a new note. */
  newNoteLocationOptions: SettingTabOption<'current' | 'folder' | 'root'>[];
}
