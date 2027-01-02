# Crawler pass for Obsidian catalyst 1.16.3

Run on 2027-01-01 against `release/obsidian-catalyst/1.16.3` at `87f0c484`. That branch was cut from `release/obsidian-public/1.16.2`, so it carried the 1.16.2 internals unchanged.

## Method

The same method as [the 1.16.2 pass](crawler-pass-1.16.2.md). Obsidian 1.16.2 and 1.16.3 were harvested against **one** typings checkout, and the two harvests were compared member by member. Each change was then read in the formatted `obsidian.asar/app.js` of the `obsidian-versions` tags:

| Tag | `app.js` blob |
| --- | --- |
| `catalyst/1.16.2` | `7a42a55682059dcd1c87e024c0d8be455f799a79` |
| `catalyst/1.16.3` | `8996eb588414eb4677e41ec7fbca89fccbda1c2e` |

The removed-name check is now a part of the crawler's report. It named `InternalPlugin.mobileFileInfo`, `MobileNavbar.hiddenForKeyboard`, `MobileToolbarButtons.hasContextual` and `MobileToolbar.attachMenu`.

The class diff found 20 changed classes, 3 new ones and 1 that is gone. The signature diff found `ClipboardManager.insertFromFilePicker`.

One check was new in this pass, and it found the most. The **text diff** replaces every identifier of one to three characters in both `app.js` files by `_`, compares the two texts, and drops each removed line that was added somewhere else. That leaves about 1500 lines for a small version, which can be read whole. It shows what the other checks cannot: a value that changed its type under the same name (`ImportedAttachment.data`), an argument that a caller now passes (`ModalWindow.cleanup`), and a property of an object that is no class (`Command.getIcon`).

## Result

The 1.16.3 harvest reported one missing member and four stale ones against the unchanged typings. After the changes it reports none of them, and only the same field-only findings as the 1.16.2 harvest. `obsidian` exports the same names in both versions.

What 1.16.2 had too was also declared on `release/obsidian-public/1.16.2`: `ImportedAttachment.subpath`, `ImportableSharedFile` (`ShareReceiver.importFiles` has read the `url` since 1.15.1) and the types of `Workspace.mobileFileInfos`. There, `ClipboardManager.insertFromFilePicker` takes whether to use the camera, not the file types.

## New types

| Types | What they are |
| --- | --- |
| `MobileToolbarContextualOptions`, `MobileToolbarContextualKind`, `MobileToolbarContextualMenu` | `MobileToolbar.contextualOptions`. The user can now choose which buttons the mobile toolbar shows in a paragraph, a list, a table, a code block and a callout. |
| `InterfaceSettingTabButtonList` | The stored order of the buttons of a mobile bar, which the "Interface" settings tab edits. |
| `ImportableSharedFile` | A `SharedFile` with the `url` that `ShareReceiver.importFiles` fetches. |

## Members added

| Type | Members |
| --- | --- |
| `Command` | `getIcon`, the icon for the current state. The mobile navigation bar and the quick action show it. |
| `AppVaultConfig` | `mobileToolbarContextualOptions` |
| `MobileToolbar` | `contextualOptions`, `createAttachMenu` |
| `MobileRightDrawer` | `file`, `headerLeftEl`, `updateHasFileInfo`. A click on the header opens the new file info modal. |
| `MobileFileInfo` | `plugin` |
| `NativeChrome` | `wasPageCovered`, `getMenuPosition`, `getOverlayEls` |
| `InterfaceSettingTab` | `configList` |
| `ModalWindow` | `cleanup` takes whether to restore the selection |
| `ImportedAttachment` | `subpath`, which 1.16.2 had too |

## Members removed or changed (breaking)

| Type | Change |
| --- | --- |
| `ImportedAttachment` | `data` is a function that reads the file, no longer a promise. Each call reads the file again. It is still `null` for a folder. |
| `ClipboardManager` | `insertFromFilePicker` takes no parameter |
| `ShareReceiver` | `importFiles` takes files with a `url`, which 1.16.2 did too |
| `InternalPlugin`, `Workspace` | `InternalPlugin.mobileFileInfo` removed. `registerMobileFileInfo` adds to `Workspace.mobileFileInfos` at once. That array and `addMobileFileInfo` are typed now. |
| `MobileNavbar` | `hiddenForKeyboard` removed. The class `mod-hidden-for-keyboard` of the `body` says it. |
| `MobileToolbar` | `attachMenu` removed, replaced by `createAttachMenu`. `layOutBar` takes the place the cursor is in instead of a list of button ids. |
| `MobileToolbarButtons` | `attach` and `hasContextual` removed. A button that attaches a file has the role `attach`. |
| `MobileToolbarContextualButton` | `id` removed. It has the `kind` of the place and the `menuOption`. |
| `MobileCustomKeyboard` | `pickPhotos` replaced by `pickNativeFiles` |
| `NativeChrome` | `isPageCovered` is a getter, so it is read-only |
| `InterfaceSettingTab` | `buildButtonOrderItems` takes a button list instead of the name of a setting |

## Findings left as they are

The field-only findings that both versions report: `BasesViewConfig`, `FileValue`, `MarkdownView` and `SyncView`. See [the 1.16 triage](crawler-triage-1.16.md).

## Not declared

1. The file info modal, which "Show info" in a file menu and the header of the right drawer open. Nothing holds its class.
2. The stack of native sheets, and its new `postSheetMessage`. It was not declared before.
3. Changes inside the bundled CodeMirror.
