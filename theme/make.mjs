// The BrishStack code theme, "Monsoon". Writes it as themes of VS Code, which Shiki and others read too, and as the
// colours of the playground: `npm run theme`.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Each colour on a light and a dark ground. All have a contrast of 4.5 or more there, also on a selection. */
export const palette = {
  ground: ['#ffffff', '#141414'],
  shade: ['#f6f6f6', '#090909'],
  soft: ['#eeeeee', '#262626'],
  line: ['#dedede', '#333333'],
  ink: ['#090909', '#f5f5f5'],
  /** Words of the language. */
  rain: ['#224bb2', '#84aefa'],
  /** Tags, components and types. */
  river: ['#03697b', '#7ad4e6'],
  /** What is called, numbers, and values that are always the same. */
  dusk: ['#6938a7', '#c5aaf7'],
  /** Texts. */
  sea: ['#126e50', '#7ddeb6'],
  /** The names of attributes and properties. */
  mist: ['#405f74', '#9cc0d6'],
  /** Comments. */
  cloud: ['#636d77', '#89939e'],
  /** Brackets, commas and operators. */
  mark: ['#555f69', '#a2acb7'],
  /** Not for words: mistakes, and what is taken away. */
  red: ['#af2938', '#f49194'],
  /** Not for words: warnings, and what is changed. */
  yellow: ['#815c0a', '#e8c773'],
};

// A later rule wins over an earlier one that is as exact.
const SCOPES = [
  ['mark', 'punctuation, keyword.operator, meta.brace, storage.type.function.arrow, punctuation.definition.tag'],
  ['rain', 'keyword, storage, storage.type, storage.modifier, keyword.operator.new, keyword.operator.expression, keyword.operator.logical.python, variable.language, punctuation.definition.keyword, entity.name.tag.yaml, markup.heading, entity.name.section'],
  ['sea', 'string, punctuation.definition.string, string punctuation.definition.string, markup.inline.raw, markup.inserted.link, constant.other.symbol'],
  ['river', 'entity.name.tag, support.class.component, entity.name.type, entity.name.class, entity.other.inherited-class, support.type, support.class, entity.name.namespace, markup.underline.link, storage.type.php, keyword.other.type.php'],
  ['dusk', 'entity.name.function, support.function, meta.function-call.generic, entity.name.function.decorator, punctuation.decorator, string.regexp, constant.character.escape'],
  ['dusk', 'constant.numeric, constant.language, constant.other, support.constant, keyword.other.unit, variable.other.constant.property, punctuation.definition.list.begin.markdown'],
  ['mist', 'entity.other.attribute-name, support.type.property-name, meta.object-literal.key, variable.css, variable.argument.css, support.type.vendored.property-name'],
  ['ink', 'variable, variable.other, variable.parameter, meta.template.expression, meta.embedded, meta.jsx.children, string.template meta.template.expression, entity.name.variable'],
  ['cloud', 'comment, punctuation.definition.comment, markup.quote', 'italic'],
  ['sea', 'markup.inserted, meta.diff.header.to-file'],
  ['red', 'markup.deleted, meta.diff.header.from-file, invalid'],
  ['', 'markup.bold', 'bold'],
  ['', 'markup.italic', 'italic'],
];

/** The theme as VS Code has it. `at` is 0 for light and 1 for dark. */
export function theme(at) {
  const c = Object.fromEntries(Object.entries(palette).map(([name, pair]) => [name, pair[at]]));
  return {
    name: `BrishStack ${at ? 'Dark' : 'Light'}`,
    type: at ? 'dark' : 'light',
    semanticHighlighting: true,
    colors: {
      foreground: c.ink,
      descriptionForeground: c.cloud,
      focusBorder: c.rain,
      'editor.background': c.ground,
      'editor.foreground': c.ink,
      'editor.lineHighlightBackground': c.shade,
      'editor.selectionBackground': `${c.rain}${at ? '59' : '2b'}`,
      'editor.wordHighlightBackground': `${c.river}26`,
      'editor.findMatchBackground': `${c.yellow}66`,
      'editor.findMatchHighlightBackground': `${c.yellow}33`,
      'editorCursor.foreground': c.rain,
      'editorLineNumber.foreground': c.cloud,
      'editorLineNumber.activeForeground': c.ink,
      'editorIndentGuide.background1': c.soft,
      'editorIndentGuide.activeBackground1': c.line,
      'editorBracketMatch.background': c.soft,
      'editorBracketMatch.border': c.cloud,
      'editorError.foreground': c.red,
      'editorWarning.foreground': c.yellow,
      'editorInfo.foreground': c.river,
      'editorWidget.background': c.shade,
      'editorWidget.border': c.line,
      'editorGroupHeader.tabsBackground': c.shade,
      'tab.activeBackground': c.ground,
      'tab.activeForeground': c.ink,
      'tab.activeBorderTop': c.rain,
      'tab.inactiveBackground': c.shade,
      'tab.inactiveForeground': c.cloud,
      'tab.border': c.line,
      'sideBar.background': c.shade,
      'sideBar.foreground': c.ink,
      'sideBar.border': c.line,
      'activityBar.background': c.shade,
      'activityBar.foreground': c.ink,
      'activityBar.inactiveForeground': c.cloud,
      'activityBar.border': c.line,
      'activityBarBadge.background': c.rain,
      'activityBarBadge.foreground': c.ground,
      'titleBar.activeBackground': c.shade,
      'titleBar.activeForeground': c.ink,
      'statusBar.background': c.shade,
      'statusBar.foreground': c.ink,
      'statusBar.border': c.line,
      'panel.background': c.ground,
      'panel.border': c.line,
      'list.activeSelectionBackground': c.soft,
      'list.activeSelectionForeground': c.ink,
      'list.inactiveSelectionBackground': c.soft,
      'list.hoverBackground': c.soft,
      'list.highlightForeground': c.rain,
      'input.background': c.ground,
      'input.foreground': c.ink,
      'input.border': c.cloud,
      'button.background': c.ink,
      'button.foreground': c.ground,
      'gitDecoration.addedResourceForeground': c.sea,
      'gitDecoration.untrackedResourceForeground': c.sea,
      'gitDecoration.modifiedResourceForeground': c.yellow,
      'gitDecoration.deletedResourceForeground': c.red,
      'gitDecoration.ignoredResourceForeground': c.cloud,
      'terminal.background': c.ground,
      'terminal.foreground': c.ink,
      ...Object.fromEntries(
        [['Black', at ? c.line : c.ink], ['Red', c.red], ['Green', c.sea], ['Yellow', c.yellow], ['Blue', c.rain], ['Magenta', c.dusk], ['Cyan', c.river], ['White', at ? c.ink : c.mark]].flatMap(
          ([name, colour]) => [[`terminal.ansi${name}`, colour], [`terminal.ansiBright${name}`, name === 'Black' ? c.cloud : colour]],
        ),
      ),
    },
    tokenColors: SCOPES.map(([colour, scope, fontStyle]) => ({
      scope: scope.split(', '),
      settings: { ...(colour && { foreground: c[colour] }), ...(fontStyle && { fontStyle }) },
    })),
  };
}

const NAMES = ['ink', 'rain', 'river', 'dusk', 'sea', 'mist', 'cloud', 'mark'];
/** What the files hold, by name. */
export const files = {
  'brishstack-light.json': `${JSON.stringify(theme(0), null, 2)}\n`,
  'brishstack-dark.json': `${JSON.stringify(theme(1), null, 2)}\n`,
  'code.css': `/* Made by make.mjs. */\n:root {\n${NAMES.map((name) => `  --code-${name}: light-dark(${palette[name].join(', ')});`).join('\n')}\n}\n`,
};
if (import.meta.main ?? process.argv[1] === import.meta.filename)
  for (const [name, text] of Object.entries(files)) writeFileSync(join(import.meta.dirname, name), text);
