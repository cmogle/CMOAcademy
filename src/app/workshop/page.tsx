import { redirect } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/server';

export default async function WorkshopHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/workshop');

  // TODO: gate by role === 'facilitator'. For scaffold, any logged-in user lands here.

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12">
      <header>
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Workshop</p>
        <h1 className="text-3xl font-semibold tracking-tight">Facilitator mode</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Live-session controls, run-of-show, and facilitator-only notes will live here.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Nothing scheduled</CardTitle>
          <CardDescription>Workshop session objects are not yet modelled.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Once the content model is decided, this surface will list upcoming runs and let you launch one.
        </CardContent>
      </Card>
    </main>
  );
}
