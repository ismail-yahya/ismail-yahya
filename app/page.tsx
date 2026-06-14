import * as React from 'react';

export default function Home(): React.JSX.Element {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-bg-primary text-text-primary">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold font-serif text-accent">İsmail Yahya</h1>
        <p className="text-xl mt-4 font-sans text-text-secondary">
          Full Stack Developer &amp; AI Engineer
        </p>
      </div>
    </main>
  );
}
