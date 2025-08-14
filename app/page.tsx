// app/page.tsx
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Meteors } from '@/components/magicui/meteors';
import { Particles } from '@/components/magicui/particles';
// import PageHeader from '@/components/PageHeader';

const endpoints = [
  {
    name: 'Films',
    path: '/films',
    description: 'Explore all Star Wars movies ever released.',
    image: '/images/flims.jpg',
  },
  {
    name: 'People',
    path: '/people',
    description: 'Meet the heroes, villains, and everyone in between.',
    image: '/images/people.webp',
  },
  {
    name: 'Planets',
    path: '/planets',
    description: 'Travel to the iconic worlds of Star Wars.',
    image: '/images/planets.jpg',
  },
  {
    name: 'Species',
    path: '/species',
    description: 'Discover the many species across the galaxy.',
    image: '/images/species.webp',
  },
  {
    name: 'Vehicles',
    path: '/vehicles',
    description: 'From speeders to massive land cruisers.',
    image: '/images/vechiles.jpg',
  },
  {
    name: 'Starships',
    path: '/starships',
    description: 'Fly the ships that made the Kessel Run.',
    image: '/images/starships.webp',
  },
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden p-6 max-w-6xl mx-auto">
      <Meteors number={50} />
      {/* Hero Section */}
      <section className="text-center space-y-4 py-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Force Finder
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Your gateway to the Star Wars universe. Browse films, characters,
          planets, and more — powered by SWAPI.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link href="/films">
            <Button size="lg">Start Exploring</Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </Link>
        </div>
      </section>
      {/* Grid of Endpoints */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 py-10">
        {endpoints.map((ep) => (
          <Card
            key={ep.name}
            className="flex flex-col justify-between hover:shadow-lg transition overflow-hidden"
          >
            <div className="relative w-full h-48">
              <Image
                src={ep.image}
                alt={`${ep.name} illustration`}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{ep.name}</CardTitle>
              <CardDescription>{ep.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={ep.path}>
                <Button className="w-full">View {ep.name}</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
