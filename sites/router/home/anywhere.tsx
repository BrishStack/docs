import { Link, memory, Outlet, Route, Router, useRouter, type ViewProps } from '@brishstack/router';

// The app of the tabs above, with an address bar around it.
const link = 'underline underline-offset-4 aria-[current]:font-semibold aria-[current]:no-underline';
const Layout = () => {
  const router = useRouter();
  return (
    <div class="w-full text-start">
      <p class="border-b border-line bg-soft px-5 py-3 font-mono text-sm sm:px-7">{router.state.location.pathname}</p>
      <div class="grid gap-4 p-5 text-lg sm:p-7">
        <nav aria-label="The small app" class="flex gap-5">
          <Link to="/" class={link}>Home</Link>
          <Link to="/teas/:id" params={{ id: 'assam' }} class={link}>Assam</Link>
        </nav>
        <Outlet />
      </div>
    </div>
  );
};
const Home = () => <p class="text-2xl font-semibold">Tea, sorted</p>;
const TeaPage = (props: ViewProps<'/teas/:id'>) => <p class="text-2xl font-semibold">A cup of {props.params.id}</p>;

export default () => (
  <Router history={memory('/')} afterMove={false}>
    <Route path="/" view={Layout}>
      <Route path="/" view={Home} />
      <Route path="/teas/:id" view={TeaPage} />
    </Route>
  </Router>
);
