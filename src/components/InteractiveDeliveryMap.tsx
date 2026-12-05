import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { VENUE_INFO } from '../data/menu';
import { Coordinates, Language } from '../types';

interface InteractiveDeliveryMapProps {
  selectedCoords: Coordinates;
  onSelectCoords: (coords: Coordinates, resolvedAddress?: string) => void;
  lang: Language;
  heightClassName?: string;
}

function createPinIcon(color: string, label?: string) {
  const safeLabel = label
    ? `<span style="margin-left:6px;background:#fff;color:#14211D;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:600;border:1px solid #E4DCCD;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,0.12);">${label}</span>`
    : '';
  return L.divIcon({
    className: 'custom-zigir-pin',
    html: `<div style="display:flex;align-items:center;transform:translate(-12px,-24px);">
      <svg width="24" height="30" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 8.5 12 18 12 18s12-9.5 12-18C24 5.373 18.627 0 12 0z" fill="${color}"/>
        <circle cx="12" cy="11.5" r="4.5" fill="#FAF7F2"/>
      </svg>
      ${safeLabel}
    </div>`,
    iconSize: [24, 30],
    iconAnchor: [12, 30],
  });
}

export function InteractiveDeliveryMap({
  selectedCoords,
  onSelectCoords,
  lang,
  heightClassName = 'h-48',
}: InteractiveDeliveryMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const deliveryMarkerRef = useRef<L.Marker | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const onSelectRef = useRef(onSelectCoords);
  const langRef = useRef(lang);

  onSelectRef.current = onSelectCoords;
  langRef.current = lang;

  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const acceptLang =
        langRef.current === 'ru'
          ? 'ru'
          : langRef.current === 'en'
          ? 'en'
          : 'uz,ru';
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=${acceptLang}`
      );
      if (!res.ok) return undefined;
      const data = await res.json();
      const addr = data?.address;
      if (!addr) return data?.display_name;
      const parts = [
        addr.road || addr.pedestrian || addr.residential || addr.neighbourhood,
        addr.house_number,
      ].filter(Boolean);
      if (parts.length > 0) return parts.join(', ');
      return addr.suburb || addr.city_district || data?.display_name;
    } catch {
      return undefined;
    }
  };

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [selectedCoords.lat, selectedCoords.lon],
      zoom: 13,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    // Kitchen marker (Iso Shashliklari)
    L.marker([VENUE_INFO.lat, VENUE_INFO.lon], {
      icon: createPinIcon('#0E3B2E', VENUE_INFO.name),
      interactive: false,
    }).addTo(map);

    // Draggable user delivery marker
    const deliveryMarker = L.marker([selectedCoords.lat, selectedCoords.lon], {
      icon: createPinIcon('#C87A19'),
      draggable: true,
    }).addTo(map);

    const routeLine = L.polyline(
      [
        [VENUE_INFO.lat, VENUE_INFO.lon],
        [selectedCoords.lat, selectedCoords.lon],
      ],
      {
        color: '#0E3B2E',
        weight: 2,
        dashArray: '6 6',
        opacity: 0.65,
      }
    ).addTo(map);

    const handleNewPosition = async (lat: number, lon: number) => {
      deliveryMarker.setLatLng([lat, lon]);
      routeLine.setLatLngs([
        [VENUE_INFO.lat, VENUE_INFO.lon],
        [lat, lon],
      ]);
      onSelectRef.current({ lat, lon });
      const resolved = await reverseGeocode(lat, lon);
      if (resolved) {
        onSelectRef.current({ lat, lon }, resolved);
      }
    };

    map.on('click', (e: L.LeafletMouseEvent) => {
      handleNewPosition(e.latlng.lat, e.latlng.lng);
    });

    deliveryMarker.on('dragend', () => {
      const pos = deliveryMarker.getLatLng();
      handleNewPosition(pos.lat, pos.lng);
    });

    mapRef.current = map;
    deliveryMarkerRef.current = deliveryMarker;
    routeLineRef.current = routeLine;

    // Ensure proper size calculation when mounted inside drawer/tabs
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      deliveryMarkerRef.current = null;
      routeLineRef.current = null;
    };
  }, []);

  // Sync external coordinate updates (district change or GPS button)
  useEffect(() => {
    const map = mapRef.current;
    const marker = deliveryMarkerRef.current;
    const line = routeLineRef.current;
    if (!map || !marker || !line) return;

    marker.setLatLng([selectedCoords.lat, selectedCoords.lon]);
    line.setLatLngs([
      [VENUE_INFO.lat, VENUE_INFO.lon],
      [selectedCoords.lat, selectedCoords.lon],
    ]);
    map.setView([selectedCoords.lat, selectedCoords.lon], Math.max(map.getZoom(), 14), {
      animate: true,
    });
  }, [selectedCoords.lat, selectedCoords.lon]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClassName} rounded-xl overflow-hidden border border-[#E4DCCD] bg-[#EFE9DF] z-0`}
    />
  );
}
