// What the shop sells. In your app this comes from a database, behind functions like those at the end.

export const kinds = ['Black', 'Green', 'Oolong', 'White', 'Herbal'] as const;
export interface Tea {
  id: string;
  name: string;
  kind: (typeof kinds)[number];
  /** For 100 g, in taka. */
  price: number;
  about: string;
  minutes: number;
  degrees: number;
  /** The colour of the tea in the cup. */
  cup: string;
  sold?: boolean;
}

const teas: Tea[] = [
  { id: 'assam', name: 'Assam', kind: 'Black', price: 450, about: 'Strong and malty, from the banks of the Brahmaputra. Good with milk.', minutes: 4, degrees: 100, cup: '#9a3b12' },
  { id: 'darjeeling', name: 'Darjeeling', kind: 'Black', price: 780, about: 'First picking of the year. Light, with a taste of grapes.', minutes: 3, degrees: 95, cup: '#c8742a' },
  { id: 'earl-grey', name: 'Earl Grey', kind: 'Black', price: 520, about: 'Black tea with the oil of bergamot. Fresh and a little sweet.', minutes: 3, degrees: 100, cup: '#a5481a' },
  { id: 'sylhet-green', name: 'Sylhet green', kind: 'Green', price: 380, about: 'Grown at home, soft and grassy. A good first green tea.', minutes: 2, degrees: 80, cup: '#b9b544' },
  { id: 'sencha', name: 'Sencha', kind: 'Green', price: 640, about: 'From Japan, steamed and not roasted. Fresh, like the sea.', minutes: 2, degrees: 75, cup: '#a3ad35' },
  { id: 'jasmine', name: 'Jasmine', kind: 'Green', price: 560, about: 'Dried beside jasmine flowers for four nights. It smells of summer.', minutes: 3, degrees: 80, cup: '#d0c25a' },
  { id: 'oolong', name: 'Oolong', kind: 'Oolong', price: 820, about: 'Between green and black. Warm, with a hint of roasted nuts.', minutes: 4, degrees: 90, cup: '#c98a2e' },
  { id: 'milk-oolong', name: 'Milk oolong', kind: 'Oolong', price: 940, about: 'Soft as cream, with no milk in it at all.', minutes: 4, degrees: 90, cup: '#dcb14f' },
  { id: 'white-peony', name: 'White peony', kind: 'White', price: 1120, about: 'Young leaves, only dried. Quiet, with a taste of melon.', minutes: 5, degrees: 85, cup: '#e2c98a' },
  { id: 'silver-needle', name: 'Silver needle', kind: 'White', price: 1680, about: 'Nothing but buds, picked on two days of the year.', minutes: 5, degrees: 80, cup: '#ead7a0', sold: true },
  { id: 'rooibos', name: 'Rooibos', kind: 'Herbal', price: 410, about: 'Red and round, without caffeine. For the evening.', minutes: 6, degrees: 100, cup: '#b4431c' },
  { id: 'peppermint', name: 'Peppermint', kind: 'Herbal', price: 290, about: 'Whole leaves, cool and clear. Good after dinner.', minutes: 6, degrees: 100, cup: '#c3bd55' },
];

export interface Query {
  kind: string;
  words: string;
  sort: string;
}

export const allTeas: readonly Tea[] = teas;
export const teaOf = (id: string) => teas.find((tea) => tea.id === id);
export async function getTeas({ kind, words, sort }: Query): Promise<Tea[]> {
  const text = words.trim().toLowerCase();
  const found = teas.filter((tea) => (!kind || tea.kind === kind) && `${tea.name} ${tea.about}`.toLowerCase().includes(text));
  return sort ? found.sort((a, b) => (sort === 'most' ? b.price - a.price : a.price - b.price)) : found;
}
export async function getTea(id: string) {
  const tea = teaOf(id);
  return tea && { tea, more: teas.filter((one) => one.id !== id && !one.sold && one.kind === tea.kind).slice(0, 3) };
}
export const getBest = async () => ['assam', 'jasmine', 'milk-oolong', 'rooibos'].flatMap((id) => teaOf(id) ?? []);
