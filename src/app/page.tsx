export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <section className="w-full max-w-5xl rounded-[2rem] border border-white/40 bg-white/70 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur md:p-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.9fr] md:items-end">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">
              Tauri + Next.js + Bun + TypeScript
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                Desktop app shell is wired up and ready to build on.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                This project uses the Tauri Next.js static export setup,
                Bun-managed dependencies, and a TypeScript App Router frontend.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.35)]">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">
              Commands
            </p>
            <div className="mt-4 space-y-3 font-mono text-sm">
              <div className="rounded-xl bg-white/5 px-4 py-3">bun run dev</div>
              <div className="rounded-xl bg-white/5 px-4 py-3">
                bun run tauri dev
              </div>
              <div className="rounded-xl bg-white/5 px-4 py-3">
                bun run tauri build
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
