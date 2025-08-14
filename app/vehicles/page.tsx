'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Vehicle, extractIdFromUrl } from '@/types';
import { vehiclesApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Car, Users, Ruler, DollarSign, Gauge } from 'lucide-react';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const response = await vehiclesApi.getAll();
        setVehicles(response.data);
      } catch (err) {
        setError('Failed to fetch vehicles');
        console.error('Error fetching vehicles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const getClassColor = (vehicleClass: string) => {
    if (vehicleClass.includes('speeder')) {
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
    if (vehicleClass.includes('walker')) {
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
    if (vehicleClass.includes('tank') || vehicleClass.includes('assault')) {
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    }
    if (vehicleClass.includes('transport')) {
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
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
          <Car className="h-10 w-10 text-orange-500" />
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            Star Wars Vehicles
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover the ground vehicles, speeders, and transports that traverse the planets of the galaxy.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vehicles.map((vehicle) => {
          const vehicleId = extractIdFromUrl(vehicle.url);
          return (
            <Link key={vehicle.url} href={`/vehicles/${vehicleId}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getClassColor(vehicle.vehicle_class)}>
                      {vehicle.vehicle_class}
                    </Badge>
                    <Car className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-orange-600 transition-colors line-clamp-2">
                    {vehicle.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="text-sm text-muted-foreground line-clamp-2">
                    <span className="font-medium">Model:</span> {vehicle.model}
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Ruler className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Length:</span>
                    </div>
                    <span className="font-medium">
                      {vehicle.length === 'unknown' ? 'Unknown' : `${parseFloat(vehicle.length).toLocaleString()} m`}
                    </span>

                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Crew:</span>
                    </div>
                    <span className="font-medium">
                      {vehicle.crew === 'unknown' ? 'Unknown' : vehicle.crew}
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Gauge className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Max Speed:</span>
                      <span className="font-medium text-xs">
                        {vehicle.max_atmosphering_speed === 'unknown' ? 'Unknown' : `${vehicle.max_atmosphering_speed} km/h`}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Cost:</span>
                      <span className="font-medium text-xs">{formatCredits(vehicle.cost_in_credits)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-muted-foreground">
                      <span className="font-medium">Passengers:</span>
                    </div>
                    <span className="font-medium">{vehicle.passengers === 'unknown' ? 'Unknown' : vehicle.passengers}</span>

                    <div className="text-muted-foreground">
                      <span className="font-medium">Films:</span>
                    </div>
                    <span className="font-medium">{vehicle.films.length}</span>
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
