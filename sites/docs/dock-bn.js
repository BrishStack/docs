// The windows of the dock in Bangla. dock.js draws them in English and loads this file for a reader of Bangla: it puts
// the words below in place of those, and back again when the language changes. What is not here stays as it is.
const WORDS = {
  // Windows
  Close: 'বন্ধ করুন', Copy: 'Copy করুন', Test: 'Test করুন', 'Appearance mode': 'Light বা dark mode',
  // Search
  'No matching windows, guides, or packages.': 'কিছু পাওয়া গেল না। অন্য শব্দ দিয়ে search করুন।',
  'Open live @brishstack/js editor & preview window': 'Code লিখুন, পাশেই result দেখুন',
  'Open interactive brishstack / bstack terminal': 'Terminal-এ brishstack / bstack command চালিয়ে দেখুন',
  'Browse all 336 icons (stroke & fill) with live inspector': '৩৩৬টা icon, search করে সোজা copy করুন',
  'Appearance, Desktop & Dock, Rain, Shell, Accessibility & Shortcuts': 'Theme, dock, বৃষ্টি, terminal আর shortcut',
  'Packages Directory': 'সব package', 'Compare all 8 BrishStack packages & verified stats': 'আটটা package পাশাপাশি compare করুন',
  'Sweep a wave of rain across BRISHSTACK': 'BRISHSTACK-এর ওপর দিয়ে এক পশলা বৃষ্টি',
  'Toggle Light / Dark': 'Light / dark mode বদলান', 'Switch desktop appearance mode': 'চোখে যেটা আরাম লাগে',
  'Start Guide': 'শুরু করুন', 'Start with a small app using BrishStack': 'পাঁচ মিনিটে ছোট একটা app',
  'One CLI for the ecosystem': 'এক CLI-তেই সব', 'brishstack & bstack interactive wizard, dev hub, doctor': 'Project create, dev server আর health check',
  'Learn · Build an order desk': 'শিখুন · অর্ডার ডেস্ক বানাই', '7-step course across classes, signals, components, icons': 'সাত ধাপে খালি page থেকে পুরো app',
  'Coming from React or Vue': 'React বা Vue থেকে আসছেন?', 'The same things side by side, and what is different': 'চেনা জিনিসগুলো পাশাপাশি, আর কোথায় আলাদা',
  'A form from start to finish': 'Form, validation থেকে submit', 'Errors, focus, saving and what to do when it fails': 'Validation, focus, loading, আর request fail করলে কী করবেন',
  'Sign-in and protected pages': 'Auth আর protected routes', 'Ask before a page opens, and come back to it': 'আগে sign-in, তারপর ঠিক সেই page-এ ফেরা',
  'Load data': 'Data fetching', 'Waiting, errors and changes that show at once': 'Loading আর error state, সঙ্গে optimistic update',
  'One theme for everything': 'Theming', 'Colours, corners, light and dark across all packages': 'Color, radius আর dark mode, সব এক জায়গা থেকে',
  'Draw pages on a server': 'Server rendering (SSR)', 'Server rendering with js, router and css': 'js, router আর css দিয়ে server-এ page render',
  'Test your app': 'Testing', 'Functions, components and the whole app': 'Unit, component আর end-to-end test',
  'Open the full-page BrishStack playground': 'পুরো page জুড়ে playground',
  Examples: 'উদাহরণ', 'Finished apps and starter patterns': 'বানানো app আর site',
  'Which package?': 'কোন package-টা নেবেন?', 'Guide to picking the right BrishStack package': 'কাজ বুঝে package বেছে নিন',
  'Status, roadmap, versions, browsers, benchmarks & security': 'Project এখন কোথায় আছে, সামনে কী আসছে, কোথায় কোথায় চলে',
  // Packages
  'Packages · 8 in ecosystem': 'Packages · মোট ৮টা', '8 packages · MIT': '৮টা package · MIT',
  'Filter packages…': 'Package filter করুন…', 'Filter packages': 'Package filter করুন', 'All Packages': 'সব package', 'No matching packages': 'এমন কোনো package নেই',
  '62 classes · safe': '৬২টা class · safe', '45 primitives': '৪৫টা primitive', '84 components': '৮৪টা component', '304 · 32 logos': '৩০৪টা · ৩২টা logo', 
  'Fine-grained reactivity, stores, streaming SSR, and hydration.': 'State-এর যেটুকু বদলায়, DOM-এর শুধু সেটুকুই update হয়। সঙ্গে store, streaming SSR আর hydration।',
  'Tailwind-familiar utility classes with hostile-input safety.': 'Tailwind জানলে class-গুলো চেনাই লাগবে। Hostile input দিয়েও ভাঙা যায় না।',
  'Unstyled keyboard, focus, and ARIA behavior for any design.': 'Design আপনার। Keyboard, focus আর ARIA আগে থেকেই handle করা।',
  'Stroke & fill icon pairs plus brand logos, tree-shakable.': 'প্রতিটা icon-এর stroke আর fill দুটোই আছে, সঙ্গে brand logo। Tree-shakable।',
  'Accessible finished components with a live Theme Builder.': 'Accessible, ready-made component। Theme বদলান Theme Builder-এ।',
  'Accessible finished components with an integrated Theme Builder.': 'Accessible, ready-made component। Theme বদলান Theme Builder-এ।',
  'Type-safe routing for BrishStack, vanilla JS, or React.': 'Type-safe routing। BrishStack ছাড়াও চলে, vanilla JS বা React-এও।',
  'Markdown docs sites with softNav, JSON-LD, and llms.txt.': 'Markdown লিখুন, docs site হয়ে যাবে। softNav, JSON-LD আর llms.txt সহ।',
  'Interactive wizard, live dev hub, doctor, and lockstep upgrades.': 'Project create, dev server, health check আর upgrade, সব এক command-এ।',
  // Icons
  'Icon Finder · 336 icons': 'Icon Finder · ৩৩৬টা icon', 'Search icons': 'Icon search করুন', 'All Icons': 'সব icon',
  'Loading 336 icons…': '৩৩৬টা icon load হচ্ছে…', 'No matching icons': 'এমন কোনো icon নেই', 'Failed to load /icons-catalog.json': 'Icon load হয়নি। Page-টা reload করে দেখুন।',
  // Playground
  'Playground modules': 'যা যা import করা যায়', '62 safe classes': '৬২টা class', '304 + 32 logos': '৩০৪টা icon, ৩২টা logo',
  // Settings: the list
  'Search settings…': 'Setting search করুন…', 'Search settings': 'Setting search করুন', 'No matching settings': 'এমন কোনো setting নেই',
  // Appearance
  'Matches OS (Dark)': 'আপনার system এখন dark, তাই এটাও', 'Matches OS (Light)': 'আপনার system এখন light, তাই এটাও',
  'Manual override active — switch to System to follow OS': 'আপনি নিজে select করেছেন। System-এর theme follow করতে "System" চাপুন।',
  'Highlights toggles, active tabs, sliders & focus rings': 'Toggle, active tab, slider আর focus ring-এ এই color-টাই দেখবেন',
  'Signature bottom-right window corner silhouette': 'Window-র নিচের ডান corner-টা কেমন হবে',
  'Customize all 84 @brishstack/ui components live': '@brishstack/ui-এর ৮৪টা component নিজের মতো customize করুন',
  // Desktop and dock
  'Base size of Dock app icons': 'Dock-এর icon-গুলো কত বড় হবে', 'Smooth cosine fish-eye zoom on hover': 'Hover করলে icon বড় হয়ে ওঠে',
  'Peak scale factor under cursor': 'ঠিক cursor-এর নিচের icon-টা কত গুণ বড় হবে', 'Reveal when pointer nears bottom edge': 'Mouse একদম নিচে নিলে তবেই dock দেখা যাবে',
  'Show dots beneath open and minimized apps': 'কোন app খোলা, নিচের dot দেখে বুঝবেন', 'Backdrop frost intensity on floating windows': 'Window-র পেছনটা কতটা blur হবে',
  'Shadow depth behind floating windows': 'Window-র shadow কতটা গাঢ় হবে', 'Minimize & restore funnel duration': 'Window minimize আর restore হতে কতটা সময় নেবে',
  'Restore Dock, glass, rain, shell & accessibility settings': 'এখানে যা যা বদলেছেন, সব default-এ ফিরবে',
  // Rain
  'Tracks real rain.js water levels across BRISHSTACK': 'BRISHSTACK-এর প্রতিটা অক্ষরে এখন কতটা পানি',
  'Play or pause the rain, the cat and the mice': 'বৃষ্টি, বিড়াল আর ইঁদুর, সব একসঙ্গে pause বা play করুন', 'Continuous random pours across the wordmark': 'এখানে-ওখানে অঝোরে বৃষ্টি, থামার নাম নেই',
  'Show frosted stat cards when hovering the 8 floating logos': 'Logo-র ওপর hover করলে package-এর card দেখাবে',
  // Terminal
  'Used in bstack examples and install commands': 'Install command-গুলো এটা দিয়েই লেখা হবে', 'Unprivileged account on @brishstack': 'Terminal-এর prompt-এ এই নামটাই দেখাবে',
  'Terminal text size inside bsh window': 'Terminal-এর text কত বড় হবে', 'System host is read-only for visitors': 'System file read-only, বদলানো যায় না',
  // Accessibility
  'Disables Genie animations, icon bounce & zoom transitions': 'Window আর icon-এর animation বন্ধ থাকবে', 'Uses solid high-legibility backgrounds on windows & Dock': 'Window আর dock-এর background solid হবে, পড়তে সুবিধা',
  'Strengthens window borders, hairlines & control outlines': 'Window আর button-এর border আরও স্পষ্ট হবে', 'Adjusts reading size inside desktop windows': 'Window-র ভেতরের text কত বড় হবে',
  // Keyboard
  'Press slash outside text fields to open Spotlight': 'কোনো field-এ না লিখতে থাকলে / চাপলেই Spotlight খুলবে', 'Double-click titlebar': 'Titlebar-এ double-click',
  'Cancel line / exit raw dev mode': 'Line cancel, বা dev mode থেকে বের হওয়া', 'Line start / end · kill before / after': 'Line-এর শুরু / শেষ · আগের / পরের অংশ delete',
  // About
  'MIT Licensed · Zero Cookies & Trackers': 'MIT license · cookie নেই, tracker নেই', 'Verified Ecosystem Specifications': 'এক নজরে',
  '8 (js, css, primitives, icons, ui, router, press, cli)': '৮টা (js, css, primitives, icons, ui, router, press, cli)', '84 components + Theme Builder': '৮৪টা component, সঙ্গে Theme Builder',
  '45 unstyled accessible behaviors': '৪৫টা unstyled, accessible component', '304 UI icons (18 sets) + 32 brand logos': '৩০৪টা icon (১৮টা set), ৩২টা brand logo',
  '62 classes · safe by default': '৬২টা class · safe by default', 'Markdown sites · 2.6 kB runtime JS': 'Markdown থেকে site · browser-এ JS মাত্র 2.6 kB', 'bsh 1.0 (BrishOS in-house shell)': 'bsh 1.0 (নিজেদের বানানো shell)',
  // Messages
  'Filling BRISHSTACK...': 'BRISHSTACK ভরছে…', 'All settings restored to defaults': 'সব setting default-এ ফিরে গেছে', 'Invalid or reserved username': 'এই username চলবে না, অন্য কিছু দিন',
};
const digits = (text) => text.replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[digit]);
const PATTERNS = [
  [/^(\d+) icons?$/, (_, n) => `${digits(n)}টা icon`],
  [/^(\d+) icons · (\d+) sets$/, (_, n, sets) => `${digits(n)}টা icon · ${digits(sets)}টা set`],
  [/^Search (\d+) icons…$/, (_, n) => `${digits(n)}টা icon-এ search করুন…`],
  [/^(\d+) packages? · Install one, and what it needs comes along$/, (_, n) => `${digits(n)}টা package · একটা install করলে যা যা লাগে সব সঙ্গে আসে`],
  [/^Comes with ([^·]+?)( · Optional: .+)?$/, (_, names, more = '') => `সঙ্গে আসে ${names}${more}`],
  [/^Needs no other package( · Optional: .+)?$/, (_, more = '') => `আর কোনো package লাগে না${more}`],
  [/^Copied (\S+) for (.+)$/, (_, kind, name) => `${name}: ${kind} copy হয়েছে`],
  [/^Copied: (.+)$/, (_, text) => `Copy হয়েছে: ${text}`],
  [/^Downloaded (.+)$/, (_, name) => `${name} download হয়েছে`],
  [/^Displays branch ligature in (.+) prompt$/, (_, name) => `${name}-এর পাশে git branch-এর নাম দেখাবে`],
  [/^Open bsh — (.+)$/, (_, place) => `bsh খুলবে, ${place}`],
];

/** An English text of the dock in Bangla, or nothing when there is none. */
export function say(english) {
  const text = english.trim().replace(/\s+/g, ' ');
  if (Object.hasOwn(WORDS, text)) return WORDS[text];
  const [from, to] = PATTERNS.find(([from]) => from.test(text)) ?? [];
  return from && text.replace(from, to);
}

const ROOTS = '#macDesktop, #macToast, #macCard, .press-search .hits';
const NOT = '#bshScreen, pre';
const NAMES = ['aria-label', 'title', 'placeholder'];
const root = document.documentElement;
const docs = JSON.parse(document.getElementById('macDesktop').dataset.dockConfig).urls.docs.replace(/\/$/, '');
/** What stood in a text or an attribute before, and what was put there. */
const before = new WeakMap();

function change(owner, name, now, translate, write) {
  const all = before.get(owner) ?? {};
  const last = all[name];
  const ours = last?.bangla === now;
  if (root.lang !== 'bn') {
    if (ours) write(last.english);
    return;
  }
  if (ours) return;
  const bangla = translate(now);
  if (!bangla || bangla === now) return;
  before.set(owner, { ...all, [name]: { english: now, bangla } });
  write(bangla);
}
const words = (text) => {
  const bangla = say(text);
  return bangla && text.replace(text.trim(), () => bangla);
};
const inBangla = (href) => (href.startsWith(`${docs}/`) && !href.startsWith(`${docs}/bn/`) ? `${docs}/bn${href.slice(docs.length)}` : undefined);

function node(each) {
  const element = each.nodeType === 1 ? each : each.parentElement;
  if (!element?.closest(ROOTS) || element.closest(NOT)) return;
  if (each.nodeType === 3) return change(each, 'text', each.data, words, (text) => (each.data = text));
  if (each.nodeType !== 1) return;
  for (const name of NAMES) if (each.hasAttribute(name)) change(each, name, each.getAttribute(name), words, (text) => each.setAttribute(name, text));
  if (each.hasAttribute('href')) change(each, 'href', each.getAttribute('href'), inBangla, (href) => each.setAttribute('href', href));
}
function tree(top) {
  node(top);
  const walk = document.createTreeWalker(top, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) node(walk.currentNode);
}
export function everything() {
  for (const each of document.querySelectorAll('#macDesktop, #macToast, #macCard')) each.lang = root.lang;
  for (const each of document.querySelectorAll(ROOTS)) tree(each);
}

new MutationObserver((changes) => {
  if (changes.some(({ target }) => target === root)) return everything();
  if (root.lang !== 'bn') return;
  for (const { type, target, addedNodes } of changes) type === 'childList' ? addedNodes.forEach(tree) : node(target);
}).observe(root, { subtree: true, childList: true, characterData: true, attributeFilter: ['lang', 'href', ...NAMES] });
everything();
