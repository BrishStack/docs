/** The nine sites: name, one line, port on this Mac, hue and chroma of their colour. */
export const sites = {
  docs: ['Start here, and find anything', 4431, 0, 0],
  js: ['Update only what changed', 4433, 257, 0.189],
  css: ['Classes you know, safe by default', 4432, 195, 0.09],
  primitives: ['Behaviour for your own design', 4434, 295, 0.224],
  icons: ['304 icons, each drawn twice', 4435, 88, 0.108],
  ui: ['84 finished components', 4436, 338, 0.224],
  router: ['Links that cannot be wrong', 4437, 145, 0.167],
  press: ['Markdown to a site like this', 4438, 43, 0.146],
  editor: ['A text editor made of blocks', 4441, 12, 0.19],
} as const;
/** The same lines in Bangla. Only the docs have pages in it. */
export const inBangla: Record<keyof typeof sites, string> = {
  docs: 'সব শুরু এখান থেকেই',
  js: 'যেটুকু বদলায়, শুধু সেটুকুই update',
  css: 'চেনা utility class, safe by default',
  primitives: 'Headless component, design আপনার',
  icons: '৩০৪টা icon, stroke আর fill',
  ui: '৮৪টা ready-made component',
  router: 'Type-safe routing',
  press: 'Markdown থেকে docs site',
  // Not in Bangla yet: the line is left out there.
  editor: '',
};
export type Site = keyof typeof sites;
export const names = Object.keys(sites) as Site[];
/** On this Mac each site has a port. Online it has a name. */
export const address = (name: string) =>
  process.env.ONLINE ? `https://${name}.brishstack.com` : `http://localhost:${sites[name as Site][1]}`;
/** The theme builder lives inside the ui site at /builder/. */
export const builder = process.env.ONLINE ? 'https://ui.brishstack.com/builder/' : 'http://localhost:4436/builder/';
