'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Species, extractIdFromUrl } from '@/types';
import { speciesApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Users, Ruler, Clock, Eye, Globe } from 'lucide-react';

export default function SpeciesPage() {
  const [species, setSpecies] = useState<Species[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSpecies = async () => {
      try {
        setLoading(true);
        const response = await speciesApi.getAll();
        setSpecies(response.data);
      } catch (err) {
        setError('Failed to fetch species');
        console.error('Error fetching species:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecies();
  }, []);

  const getClassificationColor = (classification: string) => {
    switch (classification.toLowerCase()) {
      case 'mammal': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'reptile': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'artificial': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'sentient': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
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
            <Card key={i} className="h-80">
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
          <Users className="h-10 w-10 text-purple-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Star Wars Species
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover the diverse species that inhabit the Star Wars galaxy, from humans to exotic alien races.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {species.map((specie) => {
          const specieId = extractIdFromUrl(specie.url);
          return (
            <Link key={specie.url} href={`/species/${specieId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getClassificationColor(specie.classification)}>
                      {specie.classification}
                    </Badge>
                    <Users className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-purple-600 transition-colors">
                    {specie.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Ruler className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Height:</span>
                    </div>
                    <span className="font-medium">
                      {specie.average_height === 'unknown' ? 'Unknown' : `${specie.average_height} cm`}
                    </span>

                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Lifespan:</span>
                    </div>
                    <span className="font-medium">
                      {specie.average_lifespan === 'unknown' ? 'Unknown' : `${specie.average_lifespan} years`}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Designation:</span>
                      <span className="font-medium capitalize">{specie.designation}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Eye className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Eyes:</span>
                      <span className="font-medium capitalize">{specie.eye_colors.split(',')[0].trim()}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-muted-foreground">
                      <span className="font-medium">Language:</span>
                    </div>
                    <span className="font-medium capitalize">{specie.language}</span>

                    <div className="text-muted-foreground">
                      <span className="font-medium">Films:</span>
                    </div>
                    <span className="font-medium">{specie.films.length}</span>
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
