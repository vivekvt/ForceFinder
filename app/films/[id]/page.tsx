'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Film, formatReleaseDate, formatOpeningCrawl } from '@/types';
import { filmsApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Users, 
  Star, 
  Globe, 
  Rocket, 
  Car,
  Sparkles
} from 'lucide-react';

export default function FilmDetailPage() {
  const params = useParams();
  const router = useRouter();
  const filmId = params.id as string;
  
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFilm = async () => {
      if (!filmId) return;
      
      try {
        setLoading(true);
        const response = await filmsApi.getById(filmId);
        setFilm(response.data);
      } catch (err) {
        setError('Failed to fetch film details');
        console.error('Error fetching film:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilm();
  }, [filmId]);

  const getEpisodeTitle = (episode: number): string => {
    const titles: { [key: number]: string } = {
      1: 'Episode I',
      2: 'Episode II', 
      3: 'Episode III',
      4: 'Episode IV',
      5: 'Episode V',
      6: 'Episode VI'
    };
    return titles[episode] || `Episode ${episode}`;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="h-10 w-32" />
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Skeleton className="h-8 w-32 mx-auto mb-4" />
            <Skeleton className="h-12 w-96 mx-auto mb-4" />
            <Skeleton className="h-6 w-48 mx-auto" />
          </div>
          
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-64 w-full" />
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-5 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !film) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ {error || 'Film not found'}</div>
          <div className="space-x-4">
            <Button onClick={() => router.back()} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/films">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Films
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 text-sm">
            {getEpisodeTitle(film.episode_id)}
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            {film.title}
          </h1>
          
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Star className="h-5 w-5 text-yellow-500 fill-current" />
            <span className="text-lg">Episode {film.episode_id}</span>
            <span className="mx-2">•</span>
            <Calendar className="h-4 w-4" />
            <span>{formatReleaseDate(film.release_date)}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Opening Crawl */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  Opening Crawl
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64 rounded-md border p-6 bg-gradient-to-b from-muted/30 to-muted/10">
                  <pre className="text-sm leading-relaxed whitespace-pre-wrap font-mono text-center italic">
                    {formatOpeningCrawl(film.opening_crawl)}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Film Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Film Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="h-4 w-4 mt-1 text-muted-foreground" />
                  <div className="text-sm">
                    <div className="font-medium">Director</div>
                    <div className="text-muted-foreground">{film.director}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-start gap-3">
                  <Users className="h-4 w-4 mt-1 text-muted-foreground" />
                  <div className="text-sm">
                    <div className="font-medium">Producer(s)</div>
                    <div className="text-muted-foreground">{film.producer}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 mt-1 text-muted-foreground" />
                  <div className="text-sm">
                    <div className="font-medium">Release Date</div>
                    <div className="text-muted-foreground">{formatReleaseDate(film.release_date)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Characters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Characters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {film.characters.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  characters appear in this film
                </div>
              </CardContent>
            </Card>

            {/* Planets */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Planets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {film.planets.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  planets featured
                </div>
              </CardContent>
            </Card>

            {/* Starships */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Starships
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {film.starships.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  starships shown
                </div>
              </CardContent>
            </Card>

            {/* Vehicles */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Car className="h-5 w-5" />
                  Vehicles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {film.vehicles.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  vehicles featured
                </div>
              </CardContent>
            </Card>

            {/* Species */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Species
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {film.species.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  species present
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link href="/films">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Explore More Films
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
