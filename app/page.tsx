export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="rounded-full bg-brand-100 px-4 py-1 text-sm font-medium text-brand-700">
        Stage 0 — project setup complete
      </span>

      <h1 className="text-4xl font-bold tracking-tight text-brand-900 sm:text-5xl">
        CV Match AI
      </h1>

      <p className="max-w-xl text-lg text-brand-700">
        Tailor your CV to any job vacancy — truthfully. No invented skills,
        no fabricated experience. Just a clearer, better-matched version of
        the CV you already have.
      </p>

      <div className="mt-4 flex gap-3">
        <button className="rounded-lg bg-brand-600 px-6 py-3 font-medium text-white transition hover:bg-brand-700">
          Get started
        </button>
        <button className="rounded-lg border border-brand-300 px-6 py-3 font-medium text-brand-700 transition hover:bg-brand-100">
          Learn more
        </button>
      </div>

      <p className="mt-8 text-sm text-brand-400">
        If you can see this styled page running locally, Stage 0 is working.
        Sign-up and login come in Stage 1.
      </p>
    </main>
  );
}
