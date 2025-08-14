'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Planet } from '@/types';
import { planetsApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ArrowLeft,
  Globe,
  Users,
  Timer,
  Ruler,
  Droplets,
  Thermometer,
  Film,
} from 'lucide-react';

export default function PlanetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const planetId = params.id as string;

  const [planet, setPlanet] = useState<Planet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlanet = async () => {
      if (!planetId) return;

      try {
        setLoading(true);
        const response = await planetsApi.getById(planetId);
        setPlanet(response.data);
      } catch (err) {
        setError('Failed to fetch planet details');
        console.error('Error fetching planet:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanet();
  }, [planetId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-32 mb-6" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Skeleton className="h-12 w-96 mx-auto mb-4" />
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="flex justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !planet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">
            ⚠️ {error || 'Planet not found'}
          </div>
          <div className="space-x-4">
            <Button onClick={() => router.back()} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      </div>
    );
  }

  const formatPopulation = (population: string): string => {
    if (population === 'unknown') return 'Unknown';
    const num = parseInt(population);
    if (isNaN(num)) return population;
    return num.toLocaleString();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/planets">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Planets
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
            {planet.name}
          </h1>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span>Planet in the Star Wars Galaxy</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-green-500" />
                  Planetary Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Diameter</span>
                      </div>
                      <span className="text-muted-foreground">
                        {planet.diameter === 'unknown'
                          ? 'Unknown'
                          : `${parseInt(planet.diameter).toLocaleString()} km`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Timer className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Rotation Period</span>
                      </div>
                      <span className="text-muted-foreground">
                        {planet.rotation_period === 'unknown'
                          ? 'Unknown'
                          : `${planet.rotation_period} hours`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Timer className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Orbital Period</span>
                      </div>
                      <span className="text-muted-foreground">
                        {planet.orbital_period === 'unknown'
                          ? 'Unknown'
                          : `${planet.orbital_period} days`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Population</span>
                      </div>
                      <span className="text-muted-foreground">
                        {formatPopulation(planet.population)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Climate</span>
                      </div>
                      <span className="text-muted-foreground capitalize">
                        {planet.climate}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Terrain</span>
                      <span className="text-muted-foreground capitalize">
                        {planet.terrain}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Gravity</span>
                      <span className="text-muted-foreground">
                        {planet.gravity}
                      </span>
                    </div>

                    {planet.surface_water !== 'unknown' && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Droplets className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Surface Water</span>
                        </div>
                        <span className="text-muted-foreground">
                          {planet.surface_water}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Film className="h-5 w-5" />
                  Films
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {planet.films.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  films featured in
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Residents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {planet.residents.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  known residents
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/planets">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Explore More Planets
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
