'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Person } from '@/types';
import { peopleApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  User,
  Eye,
  Ruler,
  Weight,
  Calendar,
  Home,
  Film,
  Rocket,
  Car,
  Users,
} from 'lucide-react';

export default function PersonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const personId = params.id as string;

  const [person, setPerson] = useState<Person | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPerson = async () => {
      if (!personId) return;

      try {
        setLoading(true);
        const response = await peopleApi.getById(personId);
        setPerson(response.data);
      } catch (err) {
        setError('Failed to fetch person details');
        console.error('Error fetching person:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPerson();
  }, [personId]);

  const getGenderColor = (gender: string) => {
    switch (gender.toLowerCase()) {
      case 'male':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'female':
        return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200';
      case 'hermaphrodite':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="h-10 w-32" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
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
                  <div className="space-y-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="flex justify-between">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-5 w-32" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-8 w-16 mx-auto" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !person) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">
            ⚠️ {error || 'Person not found'}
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
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/people">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Characters
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Badge className={getGenderColor(person.gender)}>
              {person.gender}
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            {person.name}
          </h1>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Born {person.birth_year}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Character Details */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-500" />
                  Character Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Height</span>
                      </div>
                      <span className="text-muted-foreground">
                        {person.height === 'unknown'
                          ? 'Unknown'
                          : `${person.height} cm`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Weight className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Mass</span>
                      </div>
                      <span className="text-muted-foreground">
                        {person.mass === 'unknown'
                          ? 'Unknown'
                          : `${person.mass} kg`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Eye Color</span>
                      </div>
                      <span className="text-muted-foreground capitalize">
                        {person.eye_color}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Hair Color</span>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-4 w-4 rounded-full border border-muted-foreground/30 ${
                            person.hair_color === 'none'
                              ? 'bg-transparent'
                              : person.hair_color === 'brown'
                              ? 'bg-amber-700'
                              : person.hair_color === 'black'
                              ? 'bg-slate-900 dark:bg-slate-800'
                              : person.hair_color === 'blond' ||
                                person.hair_color === 'blonde'
                              ? 'bg-yellow-400'
                              : person.hair_color === 'white'
                              ? 'bg-slate-100 dark:bg-slate-200'
                              : person.hair_color === 'grey' ||
                                person.hair_color === 'gray'
                              ? 'bg-slate-500'
                              : person.hair_color === 'auburn'
                              ? 'bg-red-800'
                              : 'bg-amber-700'
                          }`}
                        />
                        <span className="text-muted-foreground capitalize">
                          {person.hair_color}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Skin Color</span>
                      <span className="text-muted-foreground capitalize">
                        {person.skin_color}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Birth Year</span>
                      <span className="text-muted-foreground">
                        {person.birth_year}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Films */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Film className="h-5 w-5" />
                  Films
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {person.films.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  films appeared in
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
                  {person.starships.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  starships piloted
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
                  {person.vehicles.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  vehicles operated
                </div>
              </CardContent>
            </Card>

            {/* Species */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Species
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {person.species.length || 1}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  {person.species.length === 0
                    ? 'Human (default)'
                    : 'species affiliations'}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link href="/people">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Explore More Characters
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
