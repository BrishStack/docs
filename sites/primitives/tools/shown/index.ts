// Written by `make.mjs` from the guides.
import type { Component } from '@brishstack/js';

export interface Shown {
  name: string;
  page: string;
  keys: string[][];
  load: () => Promise<{ default: Component }>;
}

export const shown: Shown[] = [
  { name: "NumberInput", page: 'number-input', keys: [["Up, Down","one step"],["PageUp, PageDown","ten steps"],["Home, End","the minimum or maximum, when set"],["Enter","reads what was typed"]], load: () => import('./number-input.tsx') },
  { name: "PinInput", page: 'pin-input', keys: [["a character","fills the box and moves on"],["Backspace","empties the box, or else the one before"],["Left, Right","previous or next box"]], load: () => import('./pin-input.tsx') },
  { name: "TagsInput", page: 'tags-input', keys: [["Enter, or the delimiter","adds the tag"],["Backspace in the empty field","removes the last tag"],["Enter, Space on a remove button","removes that tag"]], load: () => import('./tags-input.tsx') },
  { name: "Checkbox", page: 'checkbox', keys: [["Space","checks or unchecks"],["Enter","nothing, as for a native checkbox"]], load: () => import('./checkbox.tsx') },
  { name: "RadioGroup", page: 'radio-group', keys: [["arrows","moves and chooses, wrapping"],["Home, End","first or last"],["Tab","moves on; the set is one stop"]], load: () => import('./radio-group.tsx') },
  { name: "Switch", page: 'switch', keys: [["Enter, Space","turns it on or off"]], load: () => import('./switch.tsx') },
  { name: "Slider", page: 'slider', keys: [["Left, Down","one step less"],["Right, Up","one step more"],["PageUp, PageDown","ten steps"],["Home, End","the bounds, or as far as the thumb beside it"]], load: () => import('./slider.tsx') },
  { name: "Toggle", page: 'toggle', keys: [["Enter, Space","presses or releases"]], load: () => import('./toggle.tsx') },
  { name: "ToggleGroup", page: 'toggle-group', keys: [["arrows along the group","moves"],["Home, End","first or last"],["Enter, Space","presses"],["Tab","moves on; the set is one stop"]], load: () => import('./toggle-group.tsx') },
  { name: "Toolbar", page: 'toolbar', keys: [["arrows along the bar","moves"],["Home, End","first or last"],["Enter, Space","activates"],["Tab","moves on; the set is one stop"]], load: () => import('./toolbar.tsx') },
  { name: "Select", page: 'select', keys: [["Enter, Space, Up, Down on the trigger","opens on the chosen option"],["a letter on the trigger","chooses without opening"],["Up, Down, Home, End","moves"],["Enter, Space","chooses"],["a letter","jumps to an option"],["Escape, Tab","closes"]], load: () => import('./select.tsx') },
  { name: "Combobox", page: 'combobox', keys: [["Down, Up","opens and moves the highlight"],["Enter","chooses the highlighted item"],["Escape","closes; again, clears"],["Tab","closes and moves on"]], load: () => import('./combobox.tsx') },
  { name: "Listbox", page: 'listbox', keys: [["Up, Down, Home, End","moves"],["a letter","jumps to an option that starts with it"],["Enter, Space","selects, or toggles when multiple"],["Tab","moves on; the set is one stop"]], load: () => import('./listbox.tsx') },
  { name: "DatePicker", page: 'date-picker', keys: [["Enter, Space on the trigger","opens on the chosen day"],["Escape","closes and returns to the trigger"]], load: () => import('./date-picker.tsx') },
  { name: "DateField", page: 'date-field', keys: [["digits","types the part and moves on when it is full"],["Up, Down","one more or less, wrapping"],["PageUp, PageDown","a bigger step"],["Home, End","smallest or largest"],["Backspace, Delete","empties the part"],["Left, Right","the part on that side"]], load: () => import('./date-field.tsx') },
  { name: "TimeField", page: 'time-field', keys: [["digits","types the part and moves on when it is full"],["a, p","AM or PM, on that part"],["Up, Down","one more or less, wrapping"],["PageUp, PageDown","a bigger step"],["Home, End","smallest or largest"],["Backspace, Delete","empties the part"],["Left, Right","the part on that side"]], load: () => import('./time-field.tsx') },
  { name: "Calendar", page: 'calendar', keys: [["Left, Right","a day"],["Up, Down","a week"],["Home, End","to the start or end of the week"],["PageUp, PageDown","a month, or a year with Shift"],["Enter, Space","chooses the day"]], load: () => import('./calendar.tsx') },
  { name: "ColorPicker", page: 'color-picker', keys: [["arrows on the area","saturation and brightness, by 1 (10 with Shift)"],["PageUp, PageDown on the area","brightness by 10"],["arrows on the hue","hue by 1 (10 with Shift or PageUp, PageDown)"],["Home, End","the ends of saturation or hue"]], load: () => import('./color-picker.tsx') },
  { name: "DropdownMenu", page: 'dropdown-menu', keys: [["Enter, Space, Down on the trigger","opens on the first item (Up: on the last)"],["Up, Down","moves, wrapping"],["Home, End, PageUp, PageDown","first or last item"],["Enter, Space","chooses"],["Right","opens a submenu"],["Left","closes a submenu"],["a letter","jumps to an item that starts with it"],["Escape, Tab","closes"]], load: () => import('./dropdown-menu.tsx') },
  { name: "ContextMenu", page: 'context-menu', keys: [["Shift+F10, menu key","opens (where the platform has them)"],["Up, Down","moves, wrapping"],["Home, End, PageUp, PageDown","first or last item"],["Enter, Space","chooses"],["Right","opens a submenu"],["Left","closes a submenu"],["a letter","jumps to an item that starts with it"],["Escape, Tab","closes"]], load: () => import('./context-menu.tsx') },
  { name: "Menubar", page: 'menubar', keys: [["Left, Right","previous or next menu"],["Home, End","first or last menu"],["Enter, Space, Down on the trigger","opens on the first item (Up: on the last)"],["Up, Down","moves, wrapping"],["Home, End, PageUp, PageDown","first or last item"],["Enter, Space","chooses"],["Right","opens a submenu"],["Left","closes a submenu"],["a letter","jumps to an item that starts with it"],["Escape","closes, back to the bar"],["Tab","closes and leaves the bar"]], load: () => import('./menubar.tsx') },
  { name: "Command", page: 'command', keys: [["Up, Down","moves the highlight"],["Enter","runs the highlighted item"]], load: () => import('./command.tsx') },
  { name: "NavigationMenu", page: 'navigation-menu', keys: [["Tab","moves between buttons and links"],["Enter, Space","opens or closes a panel"],["Escape","closes the panel"]], load: () => import('./navigation-menu.tsx') },
  { name: "Dialog", page: 'dialog', keys: [["Enter, Space","on the trigger: Opens the dialog."],["Tab, Shift+Tab","inside a modal dialog: Moves focus, wrapping from the last element to the first and back."],["Escape","dialog open: Closes it, unless closeOnEscape is off or the handler prevents it."],["Enter, Space","on Dialog.Close: Closes it."]], load: () => import('./dialog.tsx') },
  { name: "AlertDialog", page: 'alert-dialog', keys: [["Enter, Space","On the focused button: Cancel closes, Action runs and closes."],["Tab, Shift+Tab","Moves focus inside the dialog, wrapping around."],["Escape","Closes it, as Cancel does."]], load: () => import('./alert-dialog.tsx') },
  { name: "Popover", page: 'popover', keys: [["Enter, Space","On the trigger: opens or closes it."],["Tab, Shift+Tab","Moves through the content, and out of it, which closes a non-modal popover."],["Escape","Closes the top layer only: a popover inside a dialog closes first."]], load: () => import('./popover.tsx') },
  { name: "HoverCard", page: 'hover-card', keys: [["Tab to the trigger","opens it"],["Escape","closes it"]], load: () => import('./hover-card.tsx') },
  { name: "Tooltip", page: 'tooltip', keys: [["Tab to the trigger","shows it"],["Escape","hides it"]], load: () => import('./tooltip.tsx') },
  { name: "Toast", page: 'toast', keys: [["Tab","reaches a toast and its buttons"],["Escape","dismisses the focused toast"]], load: () => import('./toast.tsx') },
  { name: "Accordion", page: 'accordion', keys: [["Up, Down","previous or next header"],["Home, End","first or last header"],["Enter, Space","shows or hides"]], load: () => import('./accordion.tsx') },
  { name: "Collapsible", page: 'collapsible', keys: [["Enter, Space","shows or hides"]], load: () => import('./collapsible.tsx') },
  { name: "Tabs", page: 'tabs', keys: [["arrows along the list","moves between tabs"],["Home, End","first or last"],["Enter, Space","selects, with activationMode=\"manual\""],["Tab","into the panel"]], load: () => import('./tabs.tsx') },
  { name: "Pagination", page: 'pagination', keys: [["Enter, Space","goes to that page"]], load: () => import('./pagination.tsx') },
  { name: "Carousel", page: 'carousel', keys: [["Enter, Space on Previous or Next","moves one slide"],["arrows on the focused viewport","scrolls, as the browser does"]], load: () => import('./carousel.tsx') },
  { name: "TreeView", page: 'tree-view', keys: [["Up, Down","previous or next item"],["Right","opens a branch, or enters it"],["Left","closes it, or goes to the parent"],["Home, End","first or last"],["Enter, Space","selects"],["a letter","finds an item"],["Tab","moves on; the set is one stop"]], load: () => import('./tree-view.tsx') },
  { name: "VirtualList", page: 'virtual-list', keys: [["arrows, PageUp, PageDown, Home, End","scrolls, as the browser does"]], load: () => import('./virtual-list.tsx') },
  { name: "ScrollArea", page: 'scroll-area', keys: [["arrows, PageUp, PageDown, Home, End, Space","scrolls, as the browser does"]], load: () => import('./scroll-area.tsx') },
  { name: "Splitter", page: 'splitter', keys: [["Tab","reaches the handle, and a panel that scrolls"],["arrows along the split","moves the handle by step"],["Home, End","the limits"],["Enter","takes the first panel to min, and back"]], load: () => import('./splitter.tsx') },
  { name: "FocusScope", page: 'focus-scope', keys: [["Tab, Shift+Tab","cycles inside, when trapped"]], load: () => import('./focus-scope.tsx') },
];
