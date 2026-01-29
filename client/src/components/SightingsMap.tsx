import { useEffect, useState } from "react";
import { MapView } from "@/components/Map";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function SightingsMap() {
  const { data: sightings, isLoading } = trpc.sightings.getVerified.useQuery();
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);

  const handleMapReady = (mapInstance: google.maps.Map) => {
    setMap(mapInstance);
  };

  useEffect(() => {
    if (!map || !sightings || sightings.length === 0) return;

    // Clear existing markers
    markers.forEach((marker) => marker.setMap(null));

    // Create new markers for verified sightings
    const newMarkers = sightings
      .filter((s) => s.latitude && s.longitude)
      .map((sighting) => {
        const marker = new google.maps.Marker({
          position: {
            lat: parseFloat(sighting.latitude!),
            lng: parseFloat(sighting.longitude!),
          },
          map,
          title: sighting.location,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: "#DC2626",
            fillOpacity: 0.8,
            strokeColor: "#000",
            strokeWeight: 2,
          },
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <h3 style="font-weight: bold; margin-bottom: 4px;">${sighting.location}</h3>
              <p style="font-size: 12px; color: #666;">
                ${new Date(sighting.dateTime).toLocaleDateString()}
              </p>
              <p style="font-size: 14px; margin-top: 8px;">${sighting.details}</p>
            </div>
          `,
        });

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        return marker;
      });

    setMarkers(newMarkers);

    // Fit map to show all markers
    if (newMarkers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      newMarkers.forEach((marker) => {
        const position = marker.getPosition();
        if (position) bounds.extend(position);
      });
      map.fitBounds(bounds);
    }
  }, [map, sightings]);

  if (isLoading) {
    return (
      <Card className="border-4 border-primary bg-card p-8">
        <p className="text-center text-muted-foreground">Loading sightings map...</p>
      </Card>
    );
  }

  if (!sightings || sightings.length === 0) {
    return (
      <Card className="border-4 border-primary bg-card p-8">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-accent mx-auto mb-4" />
          <p className="text-foreground font-bold mb-2">No Verified Sightings Yet</p>
          <p className="text-sm text-muted-foreground">
            Reported sightings will appear on this map once verified by authorities.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-4 border-primary bg-card p-4 shadow-[8px_8px_0px_0px_var(--color-primary)]">
      <div className="h-[500px] w-full rounded overflow-hidden">
        <MapView
          onMapReady={handleMapReady}
          defaultCenter={{ lat: 40.7128, lng: -74.006 }} // Default to NYC
          defaultZoom={4}
        />
      </div>
      <div className="mt-4 bg-accent/10 p-4 border-2 border-accent/20 rounded">
        <p className="text-sm font-bold text-accent uppercase mb-2">
          <AlertTriangle className="w-4 h-4 inline mr-2" />
          {sightings.length} Verified Sighting{sightings.length !== 1 ? "s" : ""}
        </p>
        <p className="text-xs text-foreground">
          Red markers indicate verified sighting locations. Click on a marker for details.
        </p>
      </div>
    </Card>
  );
}
