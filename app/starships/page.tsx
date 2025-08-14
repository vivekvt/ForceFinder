'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Starship, extractIdFromUrl } from '@/types';
import { starshipsApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Rocket, Users, Ruler, DollarSign, Zap } from 'lucide-react';

export default function StarshipsPage() {
  const [starships, setStarships] = useState<Starship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStarships = async () => {
      try {
        setLoading(true);
        const response = await starshipsApi.getAll();
        setStarships(response.data);
      } catch (err) {
        setError('Failed to fetch starships');
        console.error('Error fetching starships:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStarships();
  }, []);

  const getClassColor = (starshipClass: string) => {
    if (starshipClass.includes('fighter') || starshipClass.includes('Fighter')) {
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    }
    if (starshipClass.includes('cruiser') || starshipClass.includes('Cruiser')) {
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
    if (starshipClass.includes('corvette') || starshipClass.includes('Corvette')) {
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
    if (starshipClass.includes('Star Destroyer') || starshipClass.includes('destroyer')) {
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
  };

  const formatCredits = (credits: string): string => {
    if (credits === 'unknown') return 'Unknown';
    const num = parseInt(credits);
    if (isNaN(num)) return credits;
    return num.toLocaleString() + ' credits';
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <Skeleton className="h-12 w-64 mx-auto mb-4" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Card key={i} className="h-96">
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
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
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Rocket className="h-10 w-10 text-red-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
            Star Wars Starships
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the mighty vessels that sail through the stars, from nimble fighters to massive capital ships.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {starships.map((starship) => {
          const starshipId = extractIdFromUrl(starship.url);
          return (
            <Link key={starship.url} href={`/starships/${starshipId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getClassColor(starship.starship_class)}>
                      {starship.starship_class}
                    </Badge>
                    <Rocket className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-red-600 transition-colors">
                    {starship.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Model:</span> {starship.model}
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Ruler className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Length:</span>
                    </div>
                    <span className="font-medium">
                      {starship.length === 'unknown' ? 'Unknown' : `${parseFloat(starship.length).toLocaleString()} m`}
                    </span>

                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Crew:</span>
                    </div>
                    <span className="font-medium">
                      {starship.crew === 'unknown' ? 'Unknown' : starship.crew}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Hyperdrive:</span>
                      <span className="font-medium">{starship.hyperdrive_rating}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Cost:</span>
                      <span className="font-medium text-xs">{formatCredits(starship.cost_in_credits)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-muted-foreground">
                      <span className="font-medium">Passengers:</span>
                    </div>
                    <span className="font-medium">{starship.passengers === 'unknown' ? 'Unknown' : starship.passengers}</span>

                    <div className="text-muted-foreground">
                      <span className="font-medium">Films:</span>
                    </div>
                    <span className="font-medium">{starship.films.length}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>Data provided by the Star Wars API (SWAPI)</p>
      </div>
    </div>
  );
}
