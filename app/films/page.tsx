'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Film, extractIdFromUrl, formatReleaseDate } from '@/types';
import { filmsApi } from '@/lib/apiClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Calendar, User, Users, Film as FilmIcon, Star } from 'lucide-react';

export default function FilmsPage() {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        setLoading(true);
        const response = await filmsApi.getAll();
        // Sort films by episode order
        const sortedFilms = response.data.sort((a: Film, b: Film) => a.episode_id - b.episode_id);
        setFilms(sortedFilms);
      } catch (err) {
        setError('Failed to fetch films');
        console.error('Error fetching films:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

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
        <div className="text-center mb-8">
          <Skeleton className="h-12 w-64 mx-auto mb-4" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="h-96">
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-32 w-full mb-4" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <FilmIcon className="h-10 w-10 text-yellow-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            Star Wars Films
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the epic saga that started it all. Discover the films that defined a galaxy far, far away.
        </p>
      </div>

      {/* Films Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {films.map((film) => {
          const filmId = extractIdFromUrl(film.url);
          return (
            <Link key={film.url} href={`/films/${filmId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group border-muted">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs font-medium">
                      {getEpisodeTitle(film.episode_id)}
                    </Badge>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{film.episode_id}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-yellow-600 transition-colors line-clamp-2">
                    {film.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Opening Crawl Preview */}
                  <ScrollArea className="h-24 rounded-md border p-3 bg-muted/30">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {film.opening_crawl.replace(/\\r\\n/g, ' ').substring(0, 150)}...
                    </p>
                  </ScrollArea>

                  <Separator />

                  {/* Film Details */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{formatReleaseDate(film.release_date)}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>Directed by {film.director}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{film.characters.length} characters</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Producer Info */}
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Produced by:</span> {film.producer}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>Data provided by the Star Wars API (SWAPI)</p>
      </div>
    </div>
  );
}
