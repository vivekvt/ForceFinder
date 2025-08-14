'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Planet, extractIdFromUrl } from '@/types';
import { planetsApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Globe, Users, Timer, Ruler, Droplets, Thermometer } from 'lucide-react';

export default function PlanetsPage() {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        setLoading(true);
        const response = await planetsApi.getAll();
        setPlanets(response.data);
      } catch (err) {
        setError('Failed to fetch planets');
        console.error('Error fetching planets:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanets();
  }, []);

  const formatPopulation = (population: string): string => {
    if (population === 'unknown') return 'Unknown';
    const num = parseInt(population);
    if (isNaN(num)) return population;
    return num.toLocaleString();
  };

  const getClimateColor = (climate: string) => {
    if (climate.includes('hot') || climate.includes('arid')) {
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
    }
    if (climate.includes('cold') || climate.includes('frozen')) {
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
    if (climate.includes('temperate')) {
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
    if (climate.includes('tropical')) {
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
    return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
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
                  <Skeleton className="h-4 w-1/2" />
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
          <Globe className="h-10 w-10 text-green-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            Star Wars Planets
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the diverse worlds across the galaxy, from desert planets to ice worlds and everything in between.
        </p>
      </div>

      {/* Planets Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {planets.map((planet) => {
          const planetId = extractIdFromUrl(planet.url);
          return (
            <Link key={planet.url} href={`/planets/${planetId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getClimateColor(planet.climate)}>
                      {planet.climate.split(',')[0].trim()}
                    </Badge>
                    <Globe className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-green-600 transition-colors">
                    {planet.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Ruler className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Diameter:</span>
                    </div>
                    <span className="font-medium">
                      {planet.diameter === 'unknown' ? 'Unknown' : `${parseInt(planet.diameter).toLocaleString()} km`}
                    </span>

                    <div className="flex items-center gap-1">
                      <Timer className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Day:</span>
                    </div>
                    <span className="font-medium">
                      {planet.rotation_period === 'unknown' ? 'Unknown' : `${planet.rotation_period}h`}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Climate:</span>
                      <span className="font-medium capitalize">{planet.climate}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">🌍</span>
                      <span className="text-muted-foreground">Terrain:</span>
                      <span className="font-medium capitalize">{planet.terrain.split(',')[0].trim()}</span>
                    </div>

                    {planet.surface_water !== 'unknown' && (
                      <div className="flex items-center gap-2">
                        <Droplets className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Water:</span>
                        <span className="font-medium">{planet.surface_water}%</span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-muted-foreground">
                      <Users className="h-3 w-3 inline mr-1" />
                      <span className="font-medium">Population:</span>
                    </div>
                    <span className="font-medium">{formatPopulation(planet.population)}</span>

                    <div className="text-muted-foreground">
                      <span className="font-medium">Films:</span>
                    </div>
                    <span className="font-medium">{planet.films.length}</span>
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
