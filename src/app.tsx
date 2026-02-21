import { Suspense, type Component } from 'solid-js';

const App: Component = (props: { children: Element }) => {
  return (
    <div class="min-h-screen bg-midnight">
      <Suspense>{props.children}</Suspense>
    </div>
  );
};

export default App;
