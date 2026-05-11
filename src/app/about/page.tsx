export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">About</p>
      <h1 className="text-3xl font-semibold tracking-tight">What CMO Academy is</h1>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>
          A practical AI programme for capable people who already get answers from AI but want a workflow they
          can trust. It is not a tour of features; it is a discipline.
        </p>
        <p>
          The same curriculum drives three surfaces: self-serve, live workshop, and public discovery — all
          rendered from one source.
        </p>
      </div>
    </main>
  );
}
