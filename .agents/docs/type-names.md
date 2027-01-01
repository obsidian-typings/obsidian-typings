# Names of the internal types

Read this before you add or rename a type under `src/obsidian/internals/`. A reader should understand from the name what the type is, without opening it.

## First find out whose name it is

Obsidian's bundle is minified, so most of its classes have no readable name. Look for the word in `obsidian.d.ts`, and in the `app.js` of the version the branch models.

1. **Obsidian says the name: keep it, even when it is not pretty.** It lets a reader find the thing in Obsidian. It counts when the word is in `obsidian.d.ts`, in a view type or a plugin id, in the text of the app, or in a property or a method: `app.customCss` gives `CustomCSS`, `getPropertyInfo()` gives `PropertyInfo`.
2. **A bundled library says it: use the name of the library.** The names of the methods usually show which library it is.
3. **Nobody says it: the name is ours**, and the rules below apply.

**Before you make up a name, check that the type does not exist already.** Look for the minified class in the export map of `app.js`, the object with lines such as `LinkValue: () => nr`. When the class is there, `obsidian` exports it, and the type is an augmentation of that export and not an internal type. Two members that hold the same class get the same type.

## What a name of ours says

1. **What the thing is, in the words of Obsidian's interface or of programming in general.** An entry of "Undo close tab" is a closed tab, not a "state history".
2. **The area, when the rest of the name could belong anywhere.** A cursor position in a table cell says `Table`.
3. **For a map, the value and the key**: `ViewCreatorsByType`.
4. **For the argument of a method, `...Options`**, and not the verb of the method.

## Words that say nothing

Leave these out of a name of ours, and say what the thing is instead: `Custom`, `Data`, `Info`, `Helper`, `Wrapper`, `Unknown`, `Ex`, `Obsidian`, and `Type` at the end of a type. `Ex` stays for a type that extends an official one of the same name that cannot be augmented, such as `PlatformEx`. `Obsidian` stays where it tells a type from one of a library or of the DOM, such as `ObsidianWidgetType`.

**Say no word twice.** A type inside another one does not repeat the whole name of its parent: not `CommandsCommandsRecord`. A chain of base types gets a name for what each level adds, never `BaseBase`.

## When a type needs no name

A map with no members of its own needs no type. Write `Record<string, Command>` at the member, and say in the comment of the member what the keys are. A map with known keys, such as the built-in file extensions, is a type.

**A map that consumers extend is a type too.** `PluginsPluginsRecord` looks like a map with no members of its own, but the `README.md`, the usage page and four `bundle-compat` scenarios tell a consumer to merge its own plugin into it. Before you remove or rename a type, search `main` for its name as well: the release branches do not hold those files.

## The lint rule

`obsidian-typings/internal-type-name` on the release branches reports the words above in a name, and a word said twice. It cannot know whose name it is, so the names where Obsidian says the word are on a list in `scripts/eslint-config.ts`, `reviewedInternalTypeNames`. Add a name there only after the check in the first section.

## Renaming

A rename breaks every consumer that imports the name, so it needs the yes of the maintainer, unlike a [correction](supported-surfaces.md). Do it on both maintained branches. The name of the file follows the name of the type. Add the old and the new name to the table in [`MIGRATION.md`](../../MIGRATION.md), and name the table in the `BREAKING CHANGE:` footer. When a `bundle-compat` scenario uses the old name, push its change on `main` and the two branches right after each other: a build on a release branch takes the scenarios from `origin/main`, so it fails in between.
