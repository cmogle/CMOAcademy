import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const surfaces = [
  {
    href: '/academy',
    title: 'AI collaboration playbooks',
    description: 'Seven practical playbooks from choosing the workflow through verification.',
    cta: 'Open the academy',
  },
  {
    href: '/syllabus',
    title: 'Syllabus',
    description: 'See the full learning spine, phases, exercises, and capstone.',
    cta: 'View the syllabus',
  },
  {
    href: '/workshop',
    title: 'Workshop',
    description: 'Run a live session from the curriculum.',
    cta: 'Open facilitator mode',
  },
  {
    href: '/about',
    title: 'About',
    description: 'What CMO Academy is and who it is for.',
    cta: 'Read more',
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-16">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          CMO Academy
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Practical AI for individuals, teams, and enterprises.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          A workflow-first programme. Brief clearly. Draft, critique, revise. Ground research. Pressure-test
          decisions. Supervise execution.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {surfaces.map((s) => (
          <Card key={s.href}>
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
              <CardDescription>{s.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={s.href} className={buttonVariants()}>
                {s.cta}
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
