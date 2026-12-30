// A pretend server. It keeps everything in memory, answers after a moment, and checks for itself who asks.
// In your app, each function here is a `fetch`.
import type { CalendarDate } from '@brishstack/primitives/calendar';

export const rights = [
  'orders.see',
  'orders.send',
  'orders.refund',
  'stock.see',
  'stock.change',
  'people.see',
  'people.change',
  'roles.change',
] as const;
export type Right = (typeof rights)[number];
export const roles = ['owner', 'manager', 'packer', 'books'] as const;
export type Role = (typeof roles)[number];
export type State = 'active' | 'invited' | 'paused';

export interface Paper {
  name: string;
  size: number;
}
/** What the form of a person holds. */
export interface Details {
  name: string;
  email: string;
  phone: string;
  /** The address of the picture, or nothing. */
  photo: string;
  role: Role;
  from: CalendarDate | null;
  days: string[];
  hours: number | null;
  skills: string[];
  street: string;
  town: string;
  kinName: string;
  kinPhone: string;
  papers: Paper[];
}
export interface Person extends Details {
  id: number;
  state: State;
}
export interface Me {
  id: number;
  name: string;
  photo: string;
  role: Role;
  rights: Right[];
}
/** What can be wrong. The page has the words for it, in its language. */
export type Problem =
  | 'name'
  | 'email'
  | 'taken'
  | 'phone'
  | 'from'
  | 'hours'
  | 'password'
  | 'code'
  | 'paused'
  | 'notAllowed'
  | 'lastOwner'
  | 'gone'
  | 'offline';
export type Problems = { [Name in keyof Details]?: Problem };

/** The server said no. */
export class Refused extends Error {
  problem: Problem;
  problems: Problems;
  constructor(problem: Problem, problems: Problems = {}) {
    super(problem);
    this.problem = problem;
    this.problems = problems;
  }
}

const allowed: Record<Role, Right[]> = {
  owner: [...rights],
  manager: rights.filter((right) => right !== 'roles.change'),
  packer: ['orders.see', 'orders.send', 'stock.see'],
  books: ['orders.see', 'orders.refund', 'stock.see', 'people.see'],
};

const nobody: Details = {
  name: '',
  email: '',
  phone: '',
  photo: '',
  role: 'packer',
  from: null,
  days: ['mon', 'tue', 'wed', 'thu', 'fri'],
  hours: 40,
  skills: [],
  street: '',
  town: '',
  kinName: '',
  kinPhone: '',
  papers: [],
};
const start: [string, Role, State, string, string[]][] = [
  ['Nadia Rahman', 'owner', 'active', 'Dhaka', ['tasting', 'buying']],
  ['Jonas Weber', 'manager', 'active', 'Dhaka', ['stock', 'English']],
  ['Mei Tanaka', 'packer', 'active', 'Sylhet', ['packing']],
  ['Tomás Vega', 'books', 'active', 'Dhaka', ['taxes']],
  ['Amara Okafor', 'packer', 'active', 'Khulna', ['packing', 'forklift']],
  ['Rafiq Islam', 'packer', 'active', 'Dhaka', ['driving']],
  ['Lena Vogt', 'manager', 'paused', 'Chattogram', ['web shop']],
  ['Clara Dubois', 'books', 'invited', 'Sylhet', []],
  ['Priya Nair', 'packer', 'active', 'Rajshahi', ['packing', 'gifts']],
  ['Kwame Mensah', 'packer', 'invited', 'Dhaka', []],
  ['Sofia Rossi', 'packer', 'active', 'Barishal', ['tasting']],
  ['Farida Haque', 'packer', 'paused', 'Khulna', ['driving']],
];
let people: Person[] = start.map(([name, role, state, town, skills], index) => ({
  ...nobody,
  id: index + 1,
  name,
  email: `${name.split(' ')[0]?.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()}@leaf.example`,
  phone: `+880 1700 0000${String(index + 11)}`,
  role,
  state,
  town,
  skills,
  from: { year: 2021 + (index % 5), month: 1 + ((index * 5) % 12), day: 1 },
  papers: index % 3 ? [] : [{ name: 'contract.pdf', size: 184_320 }],
}));

/** Who is signed in. A real server reads this from the cookie of each request. */
let session: number | undefined;
/** Whose code is on its way. */
let expected: number | undefined;
/** For the tests, and for you: `leaf.offline = true` in the console. */
export const mood = { offline: false };
Object.assign(window, { leaf: mood });

async function answer<T>(work: () => T, signal?: AbortSignal): Promise<T> {
  await new Promise((done) => setTimeout(done, 150));
  signal?.throwIfAborted();
  if (mood.offline) throw new Refused('offline');
  return structuredClone(work());
}
const byId = (id: number | undefined) => people.find((person) => person.id === id);
const asker = () => byId(session) ?? refuse('notAllowed');
function refuse(problem: Problem, problems?: Problems): never {
  throw new Refused(problem, problems);
}
const need = (right: Right) => {
  if (!allowed[asker().role].includes(right)) refuse('notAllowed');
};
const tellMe = ({ id, name, photo, role }: Person): Me => ({ id, name, photo, role, rights: allowed[role] });

// ---- Signing in

export const signIn = (email: string, password: string) =>
  answer(() => {
    const person = people.find((person) => person.email === email.trim().toLowerCase());
    // The same answer for a wrong address and a wrong password: it tells nobody who works here.
    if (!person || password !== 'tea') refuse('password');
    if (person.state === 'paused') refuse('paused');
    expected = person.id;
  });
export const sendCode = (code: string) =>
  answer(() => {
    const person = byId(expected);
    if (!person || code !== '2468') refuse('code');
    session = person.id;
    expected = undefined;
    person.state = 'active';
    return tellMe(person);
  });
export const signOut = () => {
  session = undefined;
};

// ---- People

export const getPeople = (query: { words: string; role: string }, signal?: AbortSignal) =>
  answer(() => {
    need('people.see');
    const words = query.words.trim().toLowerCase();
    return people.filter(
      ({ name, email, role }) => `${name} ${email}`.toLowerCase().includes(words) && (!query.role || role === query.role),
    );
  }, signal);

/** Everyone may see their own page. */
export const getPerson = (id: number, signal?: AbortSignal) =>
  answer(() => {
    const person = byId(id);
    if (id === asker().id || allowed[asker().role].includes('people.change')) return person;
    need('people.see');
    // Where someone lives, and their papers, are only for those who need them.
    return person && { ...person, street: '', town: '', kinName: '', kinPhone: '', papers: [] };
  }, signal);
export const newPerson = (): Details => structuredClone(nobody);

export function check(details: Details): Problems {
  const problems: Problems = {};
  if (!details.name.trim()) problems.name = 'name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) problems.email = 'email';
  if (details.phone.replace(/\D/g, '').length < 8) problems.phone = 'phone';
  if (!details.from) problems.from = 'from';
  if (!details.hours) problems.hours = 'hours';
  return problems;
}
const owners = () => people.filter(({ role, state }) => role === 'owner' && state === 'active');

export const savePerson = (id: number | undefined, details: Details) =>
  answer(() => {
    const me = asker();
    const old = byId(id);
    if (id !== undefined && !old) refuse('gone');
    if (id !== me.id) need('people.change');
    // Nobody gives themselves more rights, and only an owner makes another one, or changes one.
    if (old ? old.role !== details.role && old.id === me.id : false) refuse('notAllowed');
    if (me.role !== 'owner' && id !== me.id && (details.role === 'owner' || old?.role === 'owner')) refuse('notAllowed');
    // On their own page, people without the right change how to reach them, and nothing else.
    if (old && !allowed[me.role].includes('people.change')) {
      const { role, from, days, hours, skills, papers } = old;
      details = { ...details, role, from, days, hours, skills, papers };
    }
    const problems = check(details);
    const email = details.email.trim().toLowerCase();
    if (!problems.email && people.some((other) => other.email === email && other.id !== id)) problems.email = 'taken';
    if (Object.keys(problems).length) refuse('name', problems);
    const person: Person = {
      ...details,
      email,
      name: details.name.trim(),
      id: old?.id ?? Math.max(...people.map(({ id }) => id)) + 1,
      state: old?.state ?? 'invited',
    };
    people = old ? people.map((other) => (other === old ? person : other)) : [...people, person];
    return { person, me: tellMe(asker()) };
  });

/** Lets someone in or not. `undefined` takes them off the list. */
export const setState = (id: number, state: State | undefined) =>
  answer(() => {
    need('people.change');
    const person = byId(id) ?? refuse('gone');
    if (id === session) refuse('notAllowed');
    if (person.role === 'owner') {
      if (asker().role !== 'owner') refuse('notAllowed');
      if (state !== 'active' && owners().length === 1 && owners()[0] === person) refuse('lastOwner');
    }
    if (state) person.state = state;
    else people = people.filter((other) => other !== person);
  });

// ---- Rights

export const getRoles = (signal?: AbortSignal) =>
  answer(() => {
    need('people.see');
    return { allowed, count: Object.fromEntries(roles.map((role) => [role, people.filter((person) => person.role === role).length])) as Record<Role, number> };
  }, signal);
export const saveRoles = (next: Record<Role, Right[]>) =>
  answer(() => {
    need('roles.change');
    // The rights of an owner stay, or nobody could give any back.
    Object.assign(allowed, structuredClone({ ...next, owner: allowed.owner }));
  });

// ---- Files

/** Takes a file, and says how far it is. `XMLHttpRequest` tells you the same in `upload.onprogress`. */
export async function upload(file: File, onProgress: (part: number) => void, signal: AbortSignal): Promise<string> {
  for (let part = 0; part <= 1; part += 0.1) {
    onProgress(part);
    await new Promise((done) => setTimeout(done, 90));
    signal.throwIfAborted();
    if (mood.offline) throw new Refused('offline');
  }
  return URL.createObjectURL(file);
}
