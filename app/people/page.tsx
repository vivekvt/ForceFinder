'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Person, extractIdFromUrl } from '@/types';
import { peopleApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Users, User, Eye, Ruler, Weight, Calendar } from 'lucide-react';

export default function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPeople = async () => {
      try {
        setLoading(true);
        const response = await peopleApi.getAll();
        setPeople(response.data);
      } catch (err) {
        setError('Failed to fetch people');
        console.error('Error fetching people:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPeople();
  }, []);

  const getGenderColor = (gender: string) => {
    switch (gender.toLowerCase()) {
      case 'male': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'female': return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200';
      case 'hermaphrodite': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Card key={i} className="h-80">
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
          <Users className="h-10 w-10 text-blue-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Star Wars Characters
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Meet the heroes, villains, and everyone in between from the Star Wars universe.
        </p>
      </div>

      {/* People Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {people.map((person) => {
          const personId = extractIdFromUrl(person.url);
          return (
            <Link key={person.url} href={`/people/${personId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getGenderColor(person.gender)}>
                      {person.gender}
                    </Badge>
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                    {person.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Born {person.birth_year}</span>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Ruler className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Height:</span>
                    </div>
                    <span className="font-medium">
                      {person.height === 'unknown' ? 'Unknown' : `${person.height} cm`}
                    </span>

                    <div className="flex items-center gap-1">
                      <Weight className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Mass:</span>
                    </div>
                    <span className="font-medium">
                      {person.mass === 'unknown' ? 'Unknown' : `${person.mass} kg`}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Eye className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Eyes:</span>
                      <span className="font-medium capitalize">{person.eye_color}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full border border-muted-foreground/30" style={{
                        backgroundColor: person.hair_color === 'none' ? 'transparent' : 
                                       person.hair_color === 'brown' ? '#8B4513' :
                                       person.hair_color === 'black' ? '#000000' :
                                       person.hair_color === 'blond' || person.hair_color === 'blonde' ? '#FFD700' :
                                       person.hair_color === 'white' ? '#FFFFFF' :
                                       person.hair_color === 'grey' || person.hair_color === 'gray' ? '#808080' :
                                       person.hair_color === 'auburn' ? '#A52A2A' :
                                       '#8B4513'
                      }} />
                      <span className="text-muted-foreground">Hair:</span>
                      <span className="font-medium capitalize">{person.hair_color}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Films:</span> {person.films.length}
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
