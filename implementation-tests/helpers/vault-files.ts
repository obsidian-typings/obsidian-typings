/**
 * The content of the `values.base` note, whose formulas give one value of each class a formula can return.
 */
const VALUES_BASE = `filters: file.path == "tasks/one.md"
formulas:
  BooleanValue: 'true'
  DateValue: today()
  DurationValue: duration("1d")
  FileValue: file.file
  HTMLValue: html("<b>a</b>")
  IconValue: icon("dice")
  ImageValue: image("a.png")
  LinkValue: link("folder/nested")
  ListValue: '[1, 2]'
  NullValue: 'null'
  NumberValue: '1'
  ObjectValue: note.record
  RegExpValue: /a/
  RelativeDateValue: today().relative()
  StringValue: '"a"'
  TagValue: file.tags[0]
  UrlValue: link("https://obsidian.md")
views:
  - type: table
    name: Table
    groupBy:
      property: file.name
      direction: ASC
`;

/**
 * The notes the test vault holds before Obsidian opens it.
 *
 * A media file is empty on purpose: its view opens all the same, and only the view is tested.
 */
export const VAULT_FILES = {
  'folder/nested.md': 'Nested note.\n',
  'links.md': '---\nrelated: "[[folder/nested]]"\n---\n\nA link to [[folder/nested]] and an embed of ![[folder/nested]].\n',
  'media/audio.mp3': '',
  'media/board.canvas': '{}',
  'media/document.pdf': '',
  'media/image.png': '',
  'media/video.mp4': '',
  'self.base': 'filters: file.path == this.file.path\n',
  'tasks.base': 'filters: file.hasTag("task")\nviews:\n  - type: table\n    name: Table\n',
  'tasks/one.md': '---\nrecord:\n  key: value\n---\n\n#task\n',
  'tasks/two.md': '#task\n',
  'values.base': VALUES_BASE
} as const;
