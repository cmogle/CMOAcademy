import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { content } from '@/lib/content';
import { createClient } from '@/lib/supabase/server';

export default async function LearnHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/learn');

  const programmes = await content.listProgrammes();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12">
      <header>
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Self-serve</p>
        <h1 className="text-3xl font-semibold tracking-tight">Your programmes</h1>
      </header>
      <section className="grid gap-4 sm:grid-cols-2">
        {programmes.map((p) => (
          <Card key={p.slug}>
            <CardHeader>
              <CardTitle>{p.title}</CardTitle>
              <CardDescription>{p.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link className="text-sm font-medium underline" href={`/learn/${p.slug}`}>
                Open programme
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
