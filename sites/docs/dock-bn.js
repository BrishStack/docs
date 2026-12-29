// The windows of the dock in Bangla. dock.js draws them in English and loads this file for a reader of Bangla: it puts
// the words below in place of those, and back again when the language changes. What is not here stays as it is.
const WORDS = {
  // Windows
  Close: 'বন্ধ করুন', Minimize: 'নামিয়ে রাখুন', Maximize: 'বড় করুন', Restore: 'আগের মাপে', 'Toggle sidebar': 'সাইডবার',
  Copy: 'কপি', Docs: 'ডকস', Light: 'লাইট', Dark: 'ডার্ক', System: 'সিস্টেম', Reset: 'রিসেট', Test: 'দেখুন', Random: 'যেকোনো একটা',
  // Theme
  'Appearance mode': 'লাইট না ডার্ক', 'Auto · Dark': 'এখন ডার্ক', 'Auto · Light': 'এখন লাইট', Auto: 'নিজে নিজে',
  'Theme: System (light)': 'থিম: সিস্টেমের মতো (লাইট)', 'Theme: System (dark)': 'থিম: সিস্টেমের মতো (ডার্ক)',
  'Theme: light': 'থিম: লাইট', 'Theme: dark': 'থিম: ডার্ক',
  // Search
  Window: 'উইন্ডো', Action: 'কাজ', Guide: 'গাইড', Page: 'পেজ',
  'No matching windows, guides, or packages.': 'এমন কিছু পাওয়া গেল না। অন্য শব্দ দিয়ে দেখুন।',
  'Full Playground': 'প্লেগ্রাউন্ড', 'Open live @brishstack/js editor & preview window': 'কোড লিখুন, পাশেই ফল দেখুন',
  'Open interactive brishstack / bstack terminal': 'brishstack / bstack চালিয়ে দেখার টার্মিনাল',
  'Icon Finder': 'আইকন খুঁজুন', 'Browse all 336 icons (stroke & fill) with live inspector': '৩৩৬টা আইকন, খুঁজে সোজা কপি করুন',
  'System Settings': 'সেটিংস', 'Appearance, Desktop & Dock, Rain, Shell, Accessibility & Shortcuts': 'থিম, ডক, বৃষ্টি, টার্মিনাল আর শর্টকাট',
  'Packages Directory': 'সব প্যাকেজ', 'Compare all 8 BrishStack packages & verified stats': 'আটটা প্যাকেজ পাশাপাশি দেখুন',
  'Rain Wave': 'বৃষ্টির ঢেউ', 'Sweep a wave of rain across BRISHSTACK': 'BRISHSTACK-এর ওপর দিয়ে এক পশলা বৃষ্টি',
  'Toggle Light / Dark': 'লাইট / ডার্ক বদলান', 'Switch desktop appearance mode': 'চোখে যেটা আরাম লাগে',
  'Start Guide': 'শুরু করুন', 'Start with a small app using BrishStack': 'পাঁচ মিনিটে ছোট একটা অ্যাপ',
  'One CLI for the ecosystem': 'এক CLI-তেই সব', 'brishstack & bstack interactive wizard, dev hub, doctor': 'প্রজেক্ট খোলা, চালানো আর doctor দিয়ে যাচাই',
  'Learn · Build an order desk': 'শিখুন · অর্ডার ডেস্ক বানাই', '7-step course across classes, signals, components, icons': 'সাত ধাপে খালি পেজ থেকে পুরো অ্যাপ',
  'Coming from React or Vue': 'React বা Vue থেকে আসছেন?', 'The same things side by side, and what is different': 'চেনা জিনিসগুলো পাশাপাশি, আর কোথায় আলাদা',
  'A form from start to finish': 'একটা ফর্ম, শুরু থেকে শেষ', 'Errors, focus, saving and what to do when it fails': 'ভুল ধরা, সেভ করা, আর সেভ না হলে কী করবেন',
  'Sign-in and protected pages': 'সাইন-ইন আর আটকানো পেজ', 'Ask before a page opens, and come back to it': 'আগে সাইন-ইন, তারপর ঠিক সেই পেজে ফেরা',
  'Load data': 'ডেটা আনা', 'Waiting, errors and changes that show at once': 'অপেক্ষা, এরর, আর সঙ্গে সঙ্গে দেখিয়ে দেওয়া',
  'One theme for everything': 'সবার জন্য এক থিম', 'Colours, corners, light and dark across all packages': 'রং, কোনা, লাইট আর ডার্ক, এক জায়গা থেকে',
  'Draw pages on a server': 'সার্ভার থেকে পেজ পাঠানো', 'Server rendering with js, router and css': 'js, router আর css দিয়ে server rendering',
  'Test your app': 'অ্যাপ টেস্ট করা', 'Functions, components and the whole app': 'ফাংশন, component আর পুরো অ্যাপ',
  'Playground Page': 'প্লেগ্রাউন্ডের পেজ', 'Open the full-page BrishStack playground': 'পুরো পেজ জুড়ে প্লেগ্রাউন্ড',
  Examples: 'উদাহরণ', 'Finished apps and starter patterns': 'বানানো অ্যাপ আর সাইট',
  'Which package?': 'কোন প্যাকেজটা নেবেন?', 'Guide to picking the right BrishStack package': 'কাজ দেখে প্যাকেজ বেছে নিন',
  'Project Status': 'প্রজেক্টের খবরাখবর', 'Status, roadmap, versions, browsers, benchmarks & security': 'এখন কী অবস্থা, সামনে কী, কোথায় চলে, কত দ্রুত',
  // Packages
  Packages: 'প্যাকেজ', 'Packages · 8 in ecosystem': 'প্যাকেজ · মোট ৮টা', '8 packages · MIT': '৮টা প্যাকেজ · MIT',
  'Package categories': 'প্যাকেজের ধরন', 'Filter packages…': 'প্যাকেজ খুঁজুন…', 'Filter packages': 'প্যাকেজ খুঁজুন',
  'All Packages': 'সব প্যাকেজ', 'Core Runtime': 'অ্যাপের ভিত', 'UI & Design': 'ডিজাইন', Tooling: 'টুল', 'No matching packages': 'এমন কোনো প্যাকেজ নেই',
  'Signals · SSR': 'signal · SSR', '62 classes · safe': '৬২টা ক্লাস · নিরাপদ', '45 primitives': '৪৫টা primitive', '84 components': '৮৪টা component',
  '304 · 32 logos': '৩০৪টা · ৩২টা লোগো', '5.3 kB core': 'core মাত্র 5.3 kB', '211 pages · 2.6 kB': '২১১টা পেজ · 2.6 kB',
  'Fine-grained reactivity, stores, streaming SSR, and hydration.': 'ডেটার যেটুকু বদলায়, পেজেও শুধু সেটুকুই বদলায়। সঙ্গে store আর server rendering।',
  'Tailwind-familiar utility classes with hostile-input safety.': 'Tailwind জানলে ক্লাসগুলো চেনাই লাগবে। উল্টাপাল্টা input দিয়েও ভাঙা যায় না।',
  'Unstyled keyboard, focus, and ARIA behavior for any design.': 'ডিজাইন আপনার। কিবোর্ড, focus আর ARIA আগে থেকেই সামলানো।',
  'Stroke & fill icon pairs plus brand logos, tree-shakable.': 'প্রতিটা আইকন দাগে আঁকা আর ভরাট, দুই রকম। সঙ্গে ব্র্যান্ড লোগো।',
  'Accessible finished components with a live Theme Builder.': 'রেডিমেড component, সবাই ব্যবহার করতে পারে। রং বদলান Theme Builder-এ।',
  'Accessible finished components with an integrated Theme Builder.': 'রেডিমেড component, সবাই ব্যবহার করতে পারে। রং বদলান Theme Builder-এ।',
  'Type-safe routing for BrishStack, vanilla JS, or React.': 'ভুল লিংক দিলে TypeScript-ই ধরে ফেলে। React বা সাধারণ JS-এও চলে।',
  'Markdown docs sites with softNav, JSON-LD, and llms.txt.': 'Markdown লিখুন, ডকস সাইট হয়ে যাবে। রিলোড ছাড়াই পেজ বদলায়।',
  'Interactive wizard, live dev hub, doctor, and lockstep upgrades.': 'প্রজেক্ট খোলা, চালানো, যাচাই আর আপডেট, সব এক কমান্ডে।',
  // Icons
  'Icon Finder · 336 icons': 'আইকন খুঁজুন · ৩৩৬টা', 'Icon categories': 'আইকনের ধরন', 'Search icons': 'আইকন খুঁজুন', 'All Icons': 'সব আইকন',
  'Loading 336 icons…': '৩৩৬টা আইকন আসছে…', 'No matching icons': 'এমন কোনো আইকন নেই', 'Failed to load /icons-catalog.json': 'আইকনগুলো আনা গেল না। পেজটা রিলোড করে দেখুন।',
  Stroke: 'দাগ', Fill: 'ভরাট', Size: 'মাপ', Color: 'রং', Current: 'লেখার রং', 'Icons Docs': 'আইকনের ডকস',
  Arrows: 'তীর', Actions: 'কাজ', Layout: 'লেআউট', Editor: 'এডিটর', Files: 'ফাইল', Media: 'মিডিয়া', People: 'মানুষ', Messages: 'মেসেজ', Status: 'অবস্থা',
  Security: 'সিকিউরিটি', 'Time and places': 'সময় আর জায়গা', Commerce: 'কেনাবেচা', Currency: 'টাকাপয়সা', Charts: 'চার্ট', Developer: 'ডেভেলপার',
  Devices: 'ডিভাইস', 'Tools and objects': 'টুকিটাকি জিনিস', 'Weather and nature': 'আবহাওয়া আর প্রকৃতি', Brands: 'ব্র্যান্ড',
  // Playground
  Playground: 'প্লেগ্রাউন্ড', 'Playground · @brishstack/js': 'প্লেগ্রাউন্ড · @brishstack/js', 'BrishStack Playground': 'BrishStack প্লেগ্রাউন্ড',
  'Playground modules': 'যা যা import করা যায়', 'Live Compiler': 'লিখলেই চলে', 'Sandbox Modules': 'যা যা import করা যায়', 'Signals & JSX': 'signal আর JSX',
  '62 safe classes': '৬২টা ক্লাস', '304 + 32 logos': '৩০৪টা আইকন, ৩২টা লোগো', 'Reload Sandbox': 'নতুন করে শুরু', 'Full Page': 'পুরো পেজে',
  // Settings: the list
  Appearance: 'থিম আর রং', 'Desktop & Dock': 'ডেস্কটপ আর ডক', 'Rain & Stage': 'বৃষ্টি', 'Shell & Terminal': 'টার্মিনাল', Accessibility: 'অ্যাক্সেসিবিলিটি',
  'Keyboard & Shortcuts': 'কিবোর্ড শর্টকাট', 'About BrishStack': 'BrishStack নিয়ে', 'Settings categories': 'সেটিংসের ধরন',
  'Search settings…': 'সেটিং খুঁজুন…', 'Search settings': 'সেটিং খুঁজুন', 'No matching settings': 'এমন কোনো সেটিং নেই',
  'Dock Icon Size': 'ডকের আইকনের মাপ', 'Reset Desktop Defaults': 'সব আগের মতো করুন', 'Rain Wave & Rainbow Fill': 'বৃষ্টির ঢেউ আর রংধনু', 'bsh Font Size': 'টার্মিনালের লেখার মাপ',
  'Quick Search Shortcut': 'খোঁজার শর্টকাট', 'Shortcut Reference': 'সব শর্টকাট',
  // Appearance
  'Theme Mode': 'লাইট না ডার্ক', 'Matches OS (Dark)': 'আপনার ডিভাইস এখন ডার্ক, তাই এটাও', 'Matches OS (Light)': 'আপনার ডিভাইস এখন লাইট, তাই এটাও',
  'Manual override active — switch to System to follow OS': 'আপনি নিজে বেছেছেন। ডিভাইসের সঙ্গে মিলিয়ে চলতে "সিস্টেম" চাপুন।',
  'Accent & Geometry': 'রং আর কোনা', 'System Accent': 'মূল রং', 'Highlights toggles, active tabs, sliders & focus rings': 'সুইচ, চালু ট্যাব আর স্লাইডারে এই রংটাই দেখবেন',
  Sky: 'আকাশি', Blue: 'নীল', Violet: 'বেগুনি', Pink: 'গোলাপি', Coral: 'কোরাল', Amber: 'হলুদ', Teal: 'টিল', Green: 'সবুজ',
  'Corner Style': 'কোনা', 'Signature bottom-right window corner silhouette': 'উইন্ডোর নিচের ডান কোনাটা কেমন হবে', Raindrop: 'বৃষ্টির ফোঁটা', Rounded: 'গোল', Sharp: 'চোখা',
  'Component Tokens': 'আপনার অ্যাপের থিম', 'UI Theme Builder': 'Theme Builder', 'Customize all 84 @brishstack/ui components live': '@brishstack/ui-এর ৮৪টা component নিজের রঙে সাজান', 'Open Builder': 'খুলুন',
  // Desktop and dock
  Dock: 'ডক', 'Icon Size': 'আইকনের মাপ', 'Base size of Dock app icons': 'ডকের আইকনগুলো কত বড় হবে',
  Magnification: 'কাছে গেলে বড় হওয়া', 'Dock Magnification': 'কাছে গেলে বড় হওয়া', 'Smooth cosine fish-eye zoom on hover': 'মাউস নিলে আইকন ফুলে ওঠে',
  'Zoom Strength': 'কতটা বড় হবে', 'Peak scale factor under cursor': 'ঠিক মাউসের নিচের আইকনটা যত গুণ হবে',
  'Auto-Hide Dock': 'ডক লুকিয়ে রাখা', 'Reveal when pointer nears bottom edge': 'মাউস একদম নিচে নিলে তবেই বের হবে',
  'Running Indicators': 'খোলা অ্যাপে ফোঁটা', 'Show dots beneath open and minimized apps': 'কোন অ্যাপ খোলা, নিচের ফোঁটা দেখে বুঝবেন',
  'Windows & Glass': 'উইন্ডো আর কাচ', 'Glass Blur': 'কাচ কতটা ঘোলা', 'Backdrop frost intensity on floating windows': 'উইন্ডোর পেছনটা কতটা ঝাপসা দেখাবে',
  'Window Elevation': 'উইন্ডোর ছায়া', 'Shadow depth behind floating windows': 'পেছনের ছায়া কতটা গাঢ়', Subtle: 'হালকা', Balanced: 'মাঝামাঝি', Deep: 'গাঢ়',
  'Genie Speed': 'ডকে ঢোকার গতি', 'Minimize & restore funnel duration': 'উইন্ডো ডকে নামতে আর উঠতে কতটা সময় নেবে', Fast: 'দ্রুত', Normal: 'সাধারণ', Slow: 'ধীরে',
  'Reset All Defaults': 'সব আগের মতো করুন', 'Restore Dock, glass, rain, shell & accessibility settings': 'এখানে যা যা বদলেছেন, সব শুরুর অবস্থায় ফিরবে',
  // Rain
  'Letter Fill Meter': 'কোন অক্ষর কতটা ভরল', 'Live Spectrum': 'পানির মাপ', 'Tracks real rain.js water levels across BRISHSTACK': 'BRISHSTACK-এর প্রতিটা অক্ষরে এখন কতটা পানি',
  Atmosphere: 'আবহাওয়া', 'Active Rainfall': 'বৃষ্টি চলুক', 'Play or pause the rain, the cat and the mice': 'বৃষ্টি, বিড়াল আর ইঁদুর, সব একসঙ্গে থামান বা চালান',
  'Storm Mode': 'ঝড়', 'Continuous random pours across the wordmark': 'এখানে-ওখানে অঝোরে বৃষ্টি, থামার নাম নেই',
  'Package Cloud Hover Cards': 'মেঘের ছোট কার্ড', 'Show frosted stat cards when hovering the 8 floating logos': 'লোগোর ওপর মাউস নিলে প্যাকেজের পরিচয় দেখাবে',
  'Quick Triggers': 'এখনই করে দেখুন', 'Trigger Wave': 'ঢেউ তুলুন', 'Rainbow Fill': 'রংধনু', 'Fill All Letters': 'সব অক্ষর ভরুন', 'Center Splash': 'মাঝখানে এক পশলা', 'Pour Center': 'ঢালুন',
  // Terminal
  'CLI Defaults': 'CLI', 'Default Package Manager': 'কোন package manager', 'Used in bstack examples and install commands': 'ইনস্টলের কমান্ডগুলো এটা দিয়েই লেখা হবে',
  'bsh (Visitor Sandbox)': 'bsh, হাতেকলমে দেখার টার্মিনাল', 'Visitor Username': 'আপনার নাম', 'Visitor username': 'আপনার নাম', 'Unprivileged account on @brishstack': 'টার্মিনালে এই নামেই দেখাবে',
  'Font Size': 'লেখার মাপ', 'Terminal text size inside bsh window': 'টার্মিনালের লেখা কত বড় হবে', 'Show Git Branch in Prompt': 'git branch দেখান',
  'System & Shell': 'সিস্টেম', 'System host is read-only for visitors': 'সিস্টেমের ফাইল শুধু পড়া যায়, বদলানো যায় না', 'Launch Terminal': 'টার্মিনাল খুলুন', 'Open bsh Terminal': 'bsh খুলুন',
  // Accessibility
  'Motion & Display': 'নড়াচড়া আর দেখা', 'Reduce Motion': 'নড়াচড়া কমান', 'Disables Genie animations, icon bounce & zoom transitions': 'উইন্ডো আর আইকনের animation বন্ধ থাকবে',
  'Reduce Transparency': 'স্বচ্ছতা কমান', 'Uses solid high-legibility backgrounds on windows & Dock': 'উইন্ডো আর ডকের পেছনটা ভরাট হবে, পড়তে সুবিধা',
  'Increase Contrast': 'আরও স্পষ্ট করুন', 'Strengthens window borders, hairlines & control outlines': 'উইন্ডো আর বাটনের দাগগুলো গাঢ় হবে',
  'UI Text Scale': 'লেখা কত বড়', 'Adjusts reading size inside desktop windows': 'উইন্ডোর ভেতরের লেখার মাপ', Compact: 'ছোট', Default: 'সাধারণ', Large: 'বড়',
  // Keyboard
  'Quick Search': 'চট করে খোঁজা', 'Enable "/" Quick Search': '"/" চাপলেই খোঁজা', 'Enable slash quick search': '"/" চাপলেই খোঁজা',
  'Press slash outside text fields to open Spotlight': 'কোথাও কিছু না লিখতে থাকলে / চাপলেই খোঁজার বক্স আসবে',
  Desktop: 'ডেস্কটপ', 'Spotlight Search': 'খোঁজার বক্স', 'Close Front Window': 'সামনের উইন্ডো বন্ধ', 'Maximize / Restore Window': 'উইন্ডো বড় বা আগের মাপে', 'Double-click titlebar': 'ওপরের বারে দুবার ক্লিক',
  'bsh Terminal': 'bsh টার্মিনাল', 'Autocomplete command or path': 'বাকিটা নিজে লিখে দেবে', 'Command history': 'আগের কমান্ড', 'Clear screen': 'স্ক্রিন পরিষ্কার',
  'Cancel line / exit raw dev mode': 'লাইন বাতিল, বা dev থেকে বের হওয়া', 'Line start / end · kill before / after': 'লাইনের শুরু / শেষ · আগের / পরের লেখা মোছা',
  'bstack dev (Raw TTY)': 'bstack dev চলার সময়', 'Open · Add · Theme · Icons · Doctor · Clear · Restart · Quit': 'খোলা · যোগ · থিম · আইকন · doctor · পরিষ্কার · আবার চালু · বন্ধ',
  // About
  'BrishStack Desktop': 'BrishStack ডেস্কটপ', 'MIT Licensed · Zero Cookies & Trackers': 'MIT লাইসেন্স · কুকি নেই, ট্র্যাকার নেই', 'Verified Ecosystem Specifications': 'এক নজরে',
  '8 (js, css, primitives, icons, ui, router, press, cli)': '৮টা (js, css, primitives, icons, ui, router, press, cli)', 'UI Library': 'ui', '84 components + Theme Builder': '৮৪টা component, সঙ্গে Theme Builder',
  Primitives: 'primitives', '45 unstyled accessible behaviors': '৪৫টা, ডিজাইন ছাড়া', Icons: 'আইকন', '304 UI icons (18 sets) + 32 brand logos': '৩০৪টা আইকন (১৮ সেট), ৩২টা লোগো',
  'CSS Engine': 'css', '62 classes · safe by default': '৬২টা ক্লাস · শুরু থেকেই নিরাপদ', 'Router Core': 'router', '5.3 kB core · type-safe': 'core 5.3 kB · ভুল লিংক ধরে ফেলে',
  'Press Docs': 'press', '211 pages · 2.6 kB runtime JS': '২১১টা পেজ · ব্রাউজারে JS মাত্র 2.6 kB', Shell: 'টার্মিনাল', 'bsh 1.0 (BrishOS in-house shell)': 'bsh 1.0 (নিজেদের বানানো)',
  'Documentation & Status': 'আরও জানুন',
  // Messages
  'Filling BRISHSTACK...': 'BRISHSTACK ভরছে…', 'All settings restored to defaults': 'সব আগের মতো হয়ে গেছে', 'Invalid or reserved username': 'এই নামটা চলবে না, অন্য কিছু দিন',
};
const digits = (text) => text.replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[digit]);
const PATTERNS = [
  [/^(\d+) icons?$/, (_, n) => `${digits(n)}টা আইকন`],
  [/^(\d+) icons · (\d+) sets$/, (_, n, sets) => `${digits(n)}টা আইকন · ${digits(sets)} সেট`],
  [/^Search (\d+) icons…$/, (_, n) => `${digits(n)}টা আইকনে খুঁজুন…`],
  [/^(\d+) packages? · Single-package install \(auto peers\)$/, (_, n) => `${digits(n)}টা প্যাকেজ · একটা ইনস্টল করলেই সঙ্গে যা লাগে চলে আসে`],
  [/^(\S+Icon) · (.+)$/, (_, name, set) => `${name} · ${WORDS[set] ?? set}`],
  [/^(\S+) \((.+)\)$/, (all, name, set) => (WORDS[set] ? `${name} (${WORDS[set]})` : all)],
  [/^Copied (\S+) for (.+)$/, (_, kind, name) => `${name}: ${kind} কপি হয়েছে`],
  [/^Copied: (.+)$/, (_, text) => `কপি হয়েছে: ${text}`],
  [/^Downloaded (.+)$/, (_, name) => `${name} নামানো হয়েছে`],
  [/^Displays branch ligature in (.+) prompt$/, (_, name) => `${name}-এর পাশে branch-এর নাম থাকবে`],
  [/^Open bsh — (.+)$/, (_, place) => `bsh খুলবে, ${place}`],
];

/** An English text of the dock in Bangla, or nothing when there is none. */
export function say(english) {
  const text = english.trim().replace(/\s+/g, ' ');
  if (Object.hasOwn(WORDS, text)) return WORDS[text];
  const [from, to] = PATTERNS.find(([from]) => from.test(text)) ?? [];
  return from && text.replace(from, to);
}

const ROOTS = '#macDesktop, #macToast, #macCard, .mac-theme-menu, [data-theme-button], .press-search .hits';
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
function everything() {
  for (const each of document.querySelectorAll('#macDesktop, #macToast, #macCard')) each.lang = root.lang;
  for (const each of document.querySelectorAll(ROOTS)) tree(each);
}

new MutationObserver((changes) => {
  if (changes.some(({ target }) => target === root)) return everything();
  if (root.lang !== 'bn') return;
  for (const { type, target, addedNodes } of changes) type === 'childList' ? addedNodes.forEach(tree) : node(target);
}).observe(root, { subtree: true, childList: true, characterData: true, attributeFilter: ['lang', 'href', ...NAMES] });
everything();
