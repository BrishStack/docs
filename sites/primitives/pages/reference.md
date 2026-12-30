# Every name

All imports, parts and functions of `@brishstack/primitives`. The options and attributes of a part are in the guide of its component.

Every component comes from `@brishstack/primitives` too. Your bundler leaves out what you do not use, in both ways.

## Forms

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [Field](/docs/field) | `@brishstack/primitives/field` | `Root`, `Label`, `Control`, `Description`, `Error` | `createField()` |
| [Label](/docs/label) | `@brishstack/primitives/label` |  |  |
| [NumberInput](/docs/number-input) | `@brishstack/primitives/number-input` | `Root`, `Input`, `Increment`, `Decrement` | `createNumberInput()` |
| [PinInput](/docs/pin-input) | `@brishstack/primitives/pin-input` | `Root`, `Input` | `createPinInput()` |
| [TagsInput](/docs/tags-input) | `@brishstack/primitives/tags-input` | `Root`, `List`, `Item`, `Remove`, `Input` | `createTagsInput()` |
| [Checkbox](/docs/checkbox) | `@brishstack/primitives/checkbox` | `Root`, `Indicator` | `createCheckbox()` |
| [RadioGroup](/docs/radio-group) | `@brishstack/primitives/radio-group` | `Root`, `Item`, `Indicator` | `createRadioGroup()` |
| [Switch](/docs/switch) | `@brishstack/primitives/switch` | `Root`, `Thumb` | `createSwitch()` |
| [Slider](/docs/slider) | `@brishstack/primitives/slider` | `Root`, `Track`, `Range`, `Thumb` | `createSlider()` |
| [Toggle](/docs/toggle) | `@brishstack/primitives/toggle` |  | `createToggle()` |
| [ToggleGroup](/docs/toggle-group) | `@brishstack/primitives/toggle-group` | `Root`, `Item` | `createToggleGroup()` |
| [Toolbar](/docs/toolbar) | `@brishstack/primitives/toolbar` | `Root`, `Button`, `Link`, `Separator` | `createToolbar()` |

## Choosing

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [Select](/docs/select) | `@brishstack/primitives/select` | `Root`, `Trigger`, `Value`, `Content`, `Item` | `createSelect()` |
| [Combobox](/docs/combobox) | `@brishstack/primitives/combobox` | `Root`, `Input`, `Content`, `Item` | `createCombobox()` |
| [Listbox](/docs/listbox) | `@brishstack/primitives/listbox` | `Root`, `Item` | `createListbox()` |
| [DatePicker](/docs/date-picker) | `@brishstack/primitives/date-picker` | `Root`, `Field`, `Trigger`, `Content`, `Calendar` | `createDatePicker()` |
| [DateField](/docs/date-field) | `@brishstack/primitives/date-field` |  | `createDateField()` |
| [TimeField](/docs/time-field) | `@brishstack/primitives/time-field` |  | `createTimeField()` |
| [Calendar](/docs/calendar) | `@brishstack/primitives/calendar` | `Root`, `Range`, `Heading`, `Previous`, `Next`, `Grid` | `parseDate()`, `toISODate()`, `today()`, `createCalendar()`, `createRangeCalendar()` |
| [ColorPicker](/docs/color-picker) | `@brishstack/primitives/color-picker` | `Root`, `Area`, `Hue`, `Input`, `Swatch` | `hexToHsv()`, `hsvToHex()`, `normalizeHex()`, `createColorPicker()` |

## Menus

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [DropdownMenu](/docs/dropdown-menu) | `@brishstack/primitives/dropdown-menu` | `Root`, `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Sub`, `SubTrigger`, `SubContent` | `createDropdownMenu()` |
| [ContextMenu](/docs/context-menu) | `@brishstack/primitives/context-menu` | `Root`, `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Sub`, `SubTrigger`, `SubContent` | `createContextMenu()` |
| [Menubar](/docs/menubar) | `@brishstack/primitives/menubar` | `Root`, `Menu`, `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Sub`, `SubTrigger`, `SubContent` | `createMenubar()` |
| [Command](/docs/command) | `@brishstack/primitives/command` | `Root`, `Input`, `List`, `Item`, `Group`, `Empty` | `createCommand()` |
| [NavigationMenu](/docs/navigation-menu) | `@brishstack/primitives/navigation-menu` | `Root`, `List`, `Item`, `Trigger`, `Content`, `Link` | `createNavigationMenu()` |

## Windows and messages

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [Dialog](/docs/dialog) | `@brishstack/primitives/dialog` | `Root`, `Trigger`, `Overlay`, `Content`, `Title`, `Description`, `Close` | `createDialog()` |
| [AlertDialog](/docs/alert-dialog) | `@brishstack/primitives/alert-dialog` | `Root`, `Trigger`, `Overlay`, `Content`, `Title`, `Description`, `Cancel`, `Action` | `createAlertDialog()` |
| [Popover](/docs/popover) | `@brishstack/primitives/popover` | `Root`, `Trigger`, `Anchor`, `Content`, `Arrow`, `Close` | `createPopover()` |
| [HoverCard](/docs/hover-card) | `@brishstack/primitives/hover-card` | `Root`, `Trigger`, `Content` | `createHoverCard()` |
| [Tooltip](/docs/tooltip) | `@brishstack/primitives/tooltip` | `Root`, `Provider`, `Trigger`, `Content` | `createTooltip()`, `createTooltipGroup()` |
| [Toast](/docs/toast) | `@brishstack/primitives/toast` | `Viewport`, `Root`, `Title`, `Description`, `Close` | `createToaster()` |
| [Progress](/docs/progress) | `@brishstack/primitives/progress` | `Root`, `Indicator` | `createProgress()` |

## Showing things

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [Accordion](/docs/accordion) | `@brishstack/primitives/accordion` | `Root`, `Item`, `Header`, `Trigger`, `Content` | `createAccordion()` |
| [Collapsible](/docs/collapsible) | `@brishstack/primitives/collapsible` | `Root`, `Trigger`, `Content` | `createCollapsible()` |
| [Tabs](/docs/tabs) | `@brishstack/primitives/tabs` | `Root`, `List`, `Trigger`, `Content` | `createTabs()` |
| [Pagination](/docs/pagination) | `@brishstack/primitives/pagination` | `Root`, `Items`, `Item`, `Previous`, `Next` | `createPagination()` |
| [Carousel](/docs/carousel) | `@brishstack/primitives/carousel` | `Root`, `Viewport`, `Slide`, `Dots`, `Previous`, `Next` | `createCarousel()` |
| [TreeView](/docs/tree-view) | `@brishstack/primitives/tree-view` | `Root`, `Item` | `createTreeView()` |
| [VirtualList](/docs/virtual-list) | `@brishstack/primitives/virtual-list` |  | `createVirtualizer()` |
| [ScrollArea](/docs/scroll-area) | `@brishstack/primitives/scroll-area` |  |  |
| [Splitter](/docs/splitter) | `@brishstack/primitives/splitter` | `Root`, `Panel`, `Handle` | `createSplitter()` |
| [Separator](/docs/separator) | `@brishstack/primitives/separator` |  |  |
| [AspectRatio](/docs/aspect-ratio) | `@brishstack/primitives/aspect-ratio` |  |  |
| [Avatar](/docs/avatar) | `@brishstack/primitives/avatar` | `Root`, `Image`, `Fallback` | `createAvatar()` |

## Building blocks

| Component | Import | Parts | Functions |
| --- | --- | --- | --- |
| [FocusScope](/docs/focus-scope) | `@brishstack/primitives/focus-scope` |  | `createFocusScope()`, `tabbables()` |
| [Presence](/docs/presence) | `@brishstack/primitives/presence` |  | `createPresence()` |
| [Portal](/docs/portal) | `@brishstack/primitives/portal` |  |  |
| [DirectionProvider](/docs/direction) | `@brishstack/primitives/direction` |  | `useDirection()` |
| [VisuallyHidden](/docs/visually-hidden) | `@brishstack/primitives/visually-hidden` |  |  |

## Types

A component with options has types with its name. For Select they are `SelectRootProps`, what `Select.Root` takes, `SelectOptions`, what `createSelect()` takes, and `SelectApi`, what it gives. They come from the same import.

`PartProps<'button'>` is what a part takes that draws a `button`. Use it for a component of your own around a part:

```tsx
import { type PartProps } from '@brishstack/primitives';
import { Dialog } from '@brishstack/primitives/dialog';

export const Close = (props: PartProps<'button'>) => (
  <Dialog.Close class="my-button" {...props} />
);
```

## Attributes for your styles

| Attribute | Values | On |
| --- | --- | --- |
| `data-command-heading` |  | Command |
| `data-date` |  | Calendar |
| `data-disabled` |  | most of them |
| `data-highlighted` |  | Combobox, Command |
| `data-hover-card` |  | HoverCard |
| `data-invalid` |  | DateField, DatePicker, Field |
| `data-max` |  | Progress |
| `data-orientation` | `horizontal`, `vertical` | RadioGroup, Separator, Slider, Splitter, Tabs, ToggleGroup, Toolbar |
| `data-outside` |  | Calendar |
| `data-placeholder` |  | DateField, DatePicker, Select, TimeField |
| `data-placement` |  | Combobox, ContextMenu, DatePicker, DropdownMenu, HoverCard, Menubar, Popover, Select, Tooltip |
| `data-range` | `end`, `middle`, `only`, `start` | Calendar |
| `data-segment` |  | DateField, DatePicker, TimeField |
| `data-selected` |  | Calendar |
| `data-state` | `closed`, `open`, `error`, `loaded`, `loading`, `active`, `inactive`, `checked`, `indeterminate`, `unchecked`, `complete`, `off`, `on` | most of them |
| `data-today` |  | Calendar |
| `data-tree-label` |  | TreeView |
| `data-tree-row` |  | TreeView |
| `data-value` |  | ColorPicker, Progress, TagsInput, TreeView |
| `data-weekend` |  | Calendar |

An attribute without values is there or not: `[data-disabled]`. [How to use them](styling.md)
