import './app.css';
import { hash, notFound, Route, Router, redirect } from '@brishstack/router';
import { render } from '@brishstack/web';
import { Frame, Page } from './frame.tsx';
import { People, PeopleList } from './pages/people.tsx';
import { MyPage, NewPerson, OnePerson } from './pages/person.tsx';
import { Rights } from './pages/rights.tsx';
import { SignIn } from './pages/sign-in.tsx';
import { Failed, Loading, Missing, NotForYou } from './pages/states.tsx';
import { getPeople, getPerson, getRoles, newPerson, type Right, type Role, roles } from './server.ts';
import { can, me, signOut } from './session.ts';
import { speak, t } from './words.ts';

const shop = 'Leaf & Co';
/** Keeps people from a page that would only fail for them. The server checks again. */
const only = (right: Right) => () => {
  if (!can(right)) throw redirect('/not-for-you');
};
const personOf = async (id: number, signal: AbortSignal) => (await getPerson(id, signal)) ?? Promise.reject(notFound());

const App = () => (
  // Addresses after a `#` work on every server. With your own server, leave out `history`.
  <Router history={hash()} pending={Loading} error={Failed} notFound={{ view: Missing, title: () => `${t().notHere}, ${shop}` }}>
    <Route path="/" view={Page} title={() => t().title}>
      <Route
        path="/sign-in"
        view={SignIn}
        // Whoever comes here is signed out. An unsaved form has asked by then.
        before={signOut}
        search={(query) => ({ next: query.get('next')?.match(/^\/(?![/\\])/) ? (query.get('next') as string) : '/' })}
        title={() => `${t().signIn}, ${shop}`}
      />
      <Route
        path="/"
        view={Frame}
        before={({ location }) => {
          if (!me()) throw redirect('/sign-in', { search: { next: location.href } });
        }}
      >
        <Route
          path="/"
          before={() => {
            throw redirect(can('people.see') ? '/people' : '/me');
          }}
        />
        <Route
          path="/people"
          view={People}
          before={only('people.see')}
          search={(query) => ({ words: query.get('words') ?? '', role: roles.find((role) => role === query.get('role')) ?? ('' as Role | '') })}
        >
          <Route path="/" view={PeopleList} load={({ search, signal }) => getPeople(search, signal)} title={() => `${t().people}, ${shop}`} />
        </Route>
        <Route path="/people/new" view={NewPerson} before={only('people.change')} load={newPerson} title={() => `${t().newPerson}, ${shop}`} />
        <Route
          path="/people/:id"
          view={OnePerson}
          before={only('people.see')}
          load={({ params, signal }) => personOf(Number(params.id), signal)}
          title={(person) => `${person.name}, ${shop}`}
        />
        <Route path="/rights" view={Rights} before={only('people.see')} load={({ signal }) => getRoles(signal)} title={() => `${t().rights}, ${shop}`} />
        <Route path="/me" view={MyPage} load={({ signal }) => personOf(me()?.id as number, signal)} title={() => `${t().myPage}, ${shop}`} />
        <Route path="/not-for-you" view={NotForYou} title={() => `${t().notForYou}, ${shop}`} />
        {/* Every other address, so that the menu stays. */}
        <Route
          path="/*rest"
          before={() => {
            throw notFound();
          }}
        />
      </Route>
    </Route>
  </Router>
);

speak();
render(() => <App />, document.querySelector('#app') as HTMLElement);
