'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Species } from '@/types';
import { speciesApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Users, Ruler, Clock, Eye, Film, Home } from 'lucide-react';

export default function SpeciesDetailPage() {
  const params = useParams();
  const router = useRouter();
  const speciesId = params.id as string;

  const [species, setSpecies] = useState<Species | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSpecies = async () => {
      if (!speciesId) return;

      try {
        setLoading(true);
        const response = await speciesApi.getById(speciesId);
        setSpecies(response.data);
      } catch (err) {
        setError('Failed to fetch species details');
        console.error('Error fetching species:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSpecies();
  }, [speciesId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-32 mb-6" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Skeleton className="h-12 w-96 mx-auto mb-4" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !species) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">
            ⚠️ {error || 'Species not found'}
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

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/species">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Species
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4">{species.classification}</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            {species.name}
          </h1>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{species.designation} Species</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Species Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Average Height</span>
                      </div>
                      <span className="text-muted-foreground">
                        {species.average_height === 'unknown'
                          ? 'Unknown'
                          : `${species.average_height} cm`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Average Lifespan</span>
                      </div>
                      <span className="text-muted-foreground">
                        {species.average_lifespan === 'unknown'
                          ? 'Unknown'
                          : `${species.average_lifespan} years`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Classification</span>
                      <span className="text-muted-foreground capitalize">
                        {species.classification}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Designation</span>
                      <span className="text-muted-foreground capitalize">
                        {species.designation}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Eye Colors</span>
                      </div>
                      <span className="text-muted-foreground capitalize">
                        {species.eye_colors}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Hair Colors</span>
                      <span className="text-muted-foreground capitalize">
                        {species.hair_colors}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Skin Colors</span>
                      <span className="text-muted-foreground capitalize">
                        {species.skin_colors}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Language</span>
                      <span className="text-muted-foreground">
                        {species.language}
                      </span>
                    </div>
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
                  {species.films.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  films appeared in
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  People
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {species.people.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  known individuals
                </div>
              </CardContent>
            </Card>

            {species.homeworld && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Home className="h-5 w-5" />
                    Homeworld
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center text-sm text-muted-foreground">
                    Has a known homeworld
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/species">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Explore More Species
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
