# All components

45 components and a few building blocks. Each has its behaviour and no look. The guides show BrishStack. The parts and options are the same in [React](/docs/react), [Preact](/docs/preact), [Vue](/docs/vue), [Solid](/docs/solid), [Svelte](/docs/svelte) and [Angular](/docs/angular).

## Forms

| | For |
| --- | --- |
| [Field](/docs/field) | Ties a label, a description and an error to a control, so that screen readers read them with it. |
| [Label](/docs/label) | The visible name of a control. |
| [NumberInput](/docs/number-input) | A number typed or stepped, such as how many of something. |
| [PinInput](/docs/pin-input) | A box for each character of a short code, such as one that was sent to a phone. |
| [TagsInput](/docs/tags-input) | A field for several short values that people make up themselves, each shown as a tag. |
| [Checkbox](/docs/checkbox) | Yes or no, or mixed. |
| [RadioGroup](/docs/radio-group) | One choice of a few, all in view. |
| [Switch](/docs/switch) | An on/off setting that takes effect at once. |
| [Slider](/docs/slider) | Pick a number, or a range, by dragging or with the keyboard, when about right is good enough. |
| [Toggle](/docs/toggle) | A button that stays pressed until pressed again, such as Bold in an editor. |
| [ToggleGroup](/docs/toggle-group) | Related buttons that stay pressed, with one tab stop, such as the alignment of a text. |
| [Toolbar](/docs/toolbar) | A row of controls with one tab stop, such as the buttons above a text. |

## Choosing

| | For |
| --- | --- |
| [Select](/docs/select) | A button that opens a list to choose one value from. |
| [Combobox](/docs/combobox) | A text field with suggestions, for finding one option of many by typing. |
| [Listbox](/docs/listbox) | A list that stays in view, to choose one or several options from. |
| [DatePicker](/docs/date-picker) | A date field with a calendar in a popover, for a date people may type or look up, such as a deadline. |
| [DateField](/docs/date-field) | A date typed part by part, in the locale's order. |
| [TimeField](/docs/time-field) | A time of day typed part by part, such as when a shift starts. |
| [Calendar](/docs/calendar) | A month to pick a day from, always in view. |
| [ColorPicker](/docs/color-picker) | Choose any colour by shade, hue or hex, for example for a label or a theme. |

## Menus

| | For |
| --- | --- |
| [DropdownMenu](/docs/dropdown-menu) | A button that opens a menu of actions, such as Copy and Delete. |
| [ContextMenu](/docs/context-menu) | A menu of actions for an area, opened by right-click, the menu key or a long touch. |
| [Menubar](/docs/menubar) | A row of menus, as at the top of a desktop application. |
| [Command](/docs/command) | A list of actions narrowed by typing, so that people find what an app can do without its menus. |
| [NavigationMenu](/docs/navigation-menu) | The links at the top of a website, some of which open a panel with more links. |

## Windows and messages

| | For |
| --- | --- |
| [Dialog](/docs/dialog) | A window over the page, for a short task that the rest of the page waits for. |
| [AlertDialog](/docs/alert-dialog) | A dialog that must be answered before the user can go on. |
| [Popover](/docs/popover) | A small floating panel next to what opened it. |
| [HoverCard](/docs/hover-card) | A preview of where a link leads, such as a person's profile, on hover or focus. |
| [Tooltip](/docs/tooltip) | A short description that appears on hover (mouse and pen, not touch) and on keyboard focus. |
| [Toast](/docs/toast) | Short messages that leave on their own, such as that something was saved. |
| [Progress](/docs/progress) | How far a task is, such as an upload, or that it is running when nobody knows how far. |

## Showing things

| | For |
| --- | --- |
| [Accordion](/docs/accordion) | A stack of headings that each show and hide a section, such as questions with their answers. |
| [Collapsible](/docs/collapsible) | One section that shows and hides, for details that few people need. |
| [Tabs](/docs/tabs) | Several panels in one place, of which one shows at a time. |
| [Pagination](/docs/pagination) | Numbered pages with previous and next, for a long list that is cut in parts, such as search results. |
| [Carousel](/docs/carousel) | Slides shown one at a time, to swipe or step through, such as the photos of a product. |
| [TreeView](/docs/tree-view) | Things inside things that open and close, such as files in folders. |
| [VirtualList](/docs/virtual-list) | A long list that keeps only what shows in the page, so that thousands of rows stay fast. |
| [ScrollArea](/docs/scroll-area) | A box that scrolls and can be scrolled from the keyboard, for a long text or list in a small place. |
| [Splitter](/docs/splitter) | Two panels with a divider to drag, such as a list and what is chosen in it. |
| [Separator](/docs/separator) | A line between groups of content, such as parts of a menu or a page. |
| [AspectRatio](/docs/aspect-ratio) | A box that keeps its proportions at any width, for a picture, a video or a map. |
| [Avatar](/docs/avatar) | A picture of someone, with a fallback for when it is missing, such as their initials. |

## Building blocks

| | For |
| --- | --- |
| [FocusScope](/docs/focus-scope) | Moves focus into its element when it appears, and gives it back when it goes. |
| [Presence](/docs/presence) | Keeps an element in the page until its exit animation has ended. |
| [Portal](/docs/portal) | Renders its children at the end of `document.body`, or in `mount`, so that no box around them cuts them off. |
| [DirectionProvider](/docs/direction) | Sets the writing direction of part of a page, such as an Arabic text in an English site, and its language for dates and numbers. |
| [VisuallyHidden](/docs/visually-hidden) | Content that is out of sight but read by screen readers, such as the name of an icon button. |
