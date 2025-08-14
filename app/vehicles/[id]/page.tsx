'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Vehicle } from '@/types';
import { vehiclesApi } from '@/lib/apiClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ArrowLeft,
  Car,
  Users,
  Ruler,
  DollarSign,
  Gauge,
  Film,
  Package,
} from 'lucide-react';

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const vehicleId = params.id as string;

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!vehicleId) return;

      try {
        setLoading(true);
        const response = await vehiclesApi.getById(vehicleId);
        setVehicle(response.data);
      } catch (err) {
        setError('Failed to fetch vehicle details');
        console.error('Error fetching vehicle:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [vehicleId]);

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

  if (error || !vehicle) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">
            ⚠️ {error || 'Vehicle not found'}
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

  const formatCredits = (credits: string): string => {
    if (credits === 'unknown') return 'Unknown';
    const num = parseInt(credits);
    if (isNaN(num)) return credits;
    return num.toLocaleString() + ' credits';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/vehicles">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Vehicles
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4">{vehicle.vehicle_class}</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
            {vehicle.name}
          </h1>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Car className="h-4 w-4" />
            <span>{vehicle.model}</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-orange-500" />
                  Vehicle Specifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Model</span>
                      <span className="text-muted-foreground text-right text-sm">
                        {vehicle.model}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Manufacturer</span>
                      <span className="text-muted-foreground text-right text-sm">
                        {vehicle.manufacturer}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Length</span>
                      </div>
                      <span className="text-muted-foreground">
                        {vehicle.length === 'unknown'
                          ? 'Unknown'
                          : `${parseFloat(vehicle.length).toLocaleString()} m`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Crew</span>
                      </div>
                      <span className="text-muted-foreground">
                        {vehicle.crew}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Passengers</span>
                      <span className="text-muted-foreground">
                        {vehicle.passengers}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Cost</span>
                      </div>
                      <span className="text-muted-foreground text-right text-sm">
                        {formatCredits(vehicle.cost_in_credits)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Max Speed</span>
                      </div>
                      <span className="text-muted-foreground">
                        {vehicle.max_atmosphering_speed === 'unknown'
                          ? 'Unknown'
                          : `${vehicle.max_atmosphering_speed} km/h`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Cargo Capacity</span>
                      </div>
                      <span className="text-muted-foreground text-right text-sm">
                        {vehicle.cargo_capacity === 'unknown'
                          ? 'Unknown'
                          : `${parseInt(
                              vehicle.cargo_capacity
                            ).toLocaleString()} kg`}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium">Consumables</span>
                      <span className="text-muted-foreground">
                        {vehicle.consumables}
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
                  {vehicle.films.length}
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
                  Pilots
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-center py-4">
                  {vehicle.pilots.length}
                </div>
                <div className="text-center text-sm text-muted-foreground">
                  known pilots
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/vehicles">
            <Button size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Explore More Vehicles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
