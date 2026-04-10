'use client';

import { useEffect, useState, useRef } from 'react';
import { MapPin } from 'lucide-react';
import type { Provider } from '@/lib/mockData';
import 'leaflet/dist/leaflet.css';

interface ProviderMapProps {
  providers: Provider[];
  hoveredProviderId: string | null;
  onMarkerHover: (id: string | null) => void;
  onMarkerClick: (id: string) => void;
}

export default function ProviderMap({
  providers,
  hoveredProviderId,
  onMarkerHover,
  onMarkerClick
}: ProviderMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeProvider, setActiveProvider] = useState<Provider | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [tooltipPlacement, setTooltipPlacement] = useState<'top' | 'bottom'>('top');
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Store callbacks in refs
  const onMarkerHoverRef = useRef(onMarkerHover);
  const onMarkerClickRef = useRef(onMarkerClick);

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    onMarkerHoverRef.current = onMarkerHover;
    onMarkerClickRef.current = onMarkerClick;
  }, [onMarkerHover, onMarkerClick]);

  // Create price marker icon
  const createPriceIcon = (price: number, isHovered: boolean, isFeatured: boolean) => {
    const L = (window as any).L;
    if (!L) return null;

    const bgColor = isHovered
      ? 'bg-slate-900'
      : isFeatured
        ? 'bg-gradient-to-r from-amber-400 to-orange-400'
        : 'bg-white';

    const textColor = isHovered || isFeatured ? 'text-white' : 'text-slate-900';
    const border = isHovered ? '' : isFeatured ? '' : 'border border-slate-200';
    const shadow = isHovered ? 'shadow-xl' : 'shadow-lg';
    const scale = isHovered ? 'scale-110' : '';
    const zIndex = isHovered ? 'z-[1000]' : 'z-[100]';

    return L.divIcon({
      className: 'custom-price-marker',
      html: `
        <div class="relative ${zIndex}">
          <div class="
            ${bgColor} ${textColor} ${border} ${shadow} ${scale}
            px-2.5 py-1.5 rounded-full font-semibold text-sm
            cursor-pointer transition-all duration-200 whitespace-nowrap
            hover:scale-110 hover:shadow-xl
          ">
            $${price >= 1000 ? Math.round(price / 1000) + 'k' : price}+
          </div>
          <div class="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 ${isHovered ? 'bg-slate-900' : isFeatured ? 'bg-orange-400' : 'bg-white'} rotate-45 ${border}"></div>
        </div>
      `,
      iconSize: [60, 40],
      iconAnchor: [30, 40],
    });
  };

  // Initialize map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current || mapRef.current) return;

    const initMap = async () => {
      const L = (await import('leaflet')).default;
      (window as any).L = L;

      const center: [number, number] = providers.length > 0
        ? [
            providers.reduce((sum, p) => sum + p.coordinates.lat, 0) / providers.length,
            providers.reduce((sum, p) => sum + p.coordinates.lng, 0) / providers.length
          ]
        : [25.7617, -80.1918];

      const map = L.map(mapContainerRef.current!, {
        center,
        zoom: 12,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      mapRef.current = map;
      setIsLoaded(true);
    };

    initMap();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers
  useEffect(() => {
    if (!mapRef.current || !isLoaded) return;

    const updateMarkers = async () => {
      const L = (await import('leaflet')).default;

      // Remove old markers
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current.clear();

      // Add new markers
      providers.forEach((provider) => {
        const icon = createPriceIcon(provider.priceFrom, false, provider.featured);
        if (!icon) return;

        const marker = L.marker([provider.coordinates.lat, provider.coordinates.lng], {
          icon,
          zIndexOffset: provider.featured ? 100 : 0
        }).addTo(mapRef.current!);

        marker.on('mouseover', (e: L.LeafletMouseEvent) => {
          // Clear any pending hide timeout
          if (hideTimeoutRef.current) {
            clearTimeout(hideTimeoutRef.current);
            hideTimeoutRef.current = null;
          }

          // Add delay before showing tooltip
          hoverTimeoutRef.current = setTimeout(() => {
            setActiveProvider(provider);

            // Get marker position relative to viewport using getBoundingClientRect
            const mapContainer = mapContainerRef.current;
            if (!mapContainer) return;

            const containerPoint = mapRef.current!.latLngToContainerPoint(e.latlng);
            const mapRect = mapContainer.getBoundingClientRect();

            // Calculate viewport position
            const viewportX = mapRect.left + containerPoint.x;
            const viewportY = mapRect.top + containerPoint.y;

            // Tooltip dimensions
            const tooltipHeight = 320;
            const tooltipWidth = 288;
            const appBarHeight = 80; // Account for the app bar at the top

            // Calculate space available in viewport (accounting for app bar)
            const spaceAbove = viewportY - appBarHeight - 50; // Space above minus app bar and buffer
            const spaceBelow = window.innerHeight - viewportY - 50;

            // Choose placement based on available space
            let placement: 'top' | 'bottom' = 'bottom'; // Default to bottom to avoid app bar

            if (spaceBelow >= tooltipHeight) {
              // Prefer below if there's enough space
              placement = 'bottom';
            } else if (spaceAbove >= tooltipHeight) {
              // Show above if enough space and not enough below
              placement = 'top';
            } else {
              // Neither has enough space, choose the one with more room
              placement = spaceBelow >= spaceAbove ? 'bottom' : 'top';
            }

            // Calculate X position, keeping tooltip within viewport
            const tooltipX = Math.max(tooltipWidth / 2 + 10, Math.min(viewportX, window.innerWidth - tooltipWidth / 2 - 10));

            setTooltipPlacement(placement);
            setTooltipPosition({
              x: tooltipX,
              y: viewportY
            });

            // Fade in tooltip
            setTimeout(() => setIsTooltipVisible(true), 50);
          }, 300); // 300ms delay before showing
        });

        marker.on('mouseout', () => {
          // Clear any pending show timeout
          if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
            hoverTimeoutRef.current = null;
          }

          // Delay before hiding tooltip
          hideTimeoutRef.current = setTimeout(() => {
            if (!tooltipRef.current?.matches(':hover')) {
              setIsTooltipVisible(false);
              setTimeout(() => setActiveProvider(null), 200);
            }
          }, 150);
        });

        marker.on('click', () => {
          onMarkerClickRef.current(provider.id);
        });

        markersRef.current.set(provider.id, marker);
      });

      // Fit bounds
      if (providers.length > 0) {
        const bounds = L.latLngBounds(
          providers.map(p => [p.coordinates.lat, p.coordinates.lng] as [number, number])
        );
        mapRef.current!.fitBounds(bounds, { padding: [80, 80] });
      }
    };

    updateMarkers();
  }, [providers, isLoaded]);

  // Update marker styles on hover from list (just highlight marker, no tooltip)
  useEffect(() => {
    if (!isLoaded || typeof window === 'undefined') return;

    markersRef.current.forEach((marker, id) => {
      const provider = providers.find(p => p.id === id);
      if (!provider) return;

      const isHovered = id === hoveredProviderId;
      const icon = createPriceIcon(provider.priceFrom, isHovered, provider.featured);
      if (icon) {
        marker.setIcon(icon);
        marker.setZIndexOffset(isHovered ? 1000 : provider.featured ? 100 : 0);
      }
    });
  }, [hoveredProviderId, isLoaded, providers]);

  return (
    <div className="w-full h-full relative">
      <div
        ref={mapContainerRef}
        className="w-full h-full"
        style={{ minHeight: '400px' }}
      />

      {/* Custom Tooltip - Fixed to viewport */}
      {activeProvider && isLoaded && (
        <div
          ref={tooltipRef}
          className={`fixed z-[9999] pointer-events-auto transition-all duration-300 ease-out ${
            isTooltipVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{
            left: tooltipPosition.x,
            top: tooltipPlacement === 'top' ? tooltipPosition.y - 45 : tooltipPosition.y + 40,
            transform: tooltipPlacement === 'top' ? 'translate(-50%, -100%)' : 'translate(-50%, 0)'
          }}
          onMouseEnter={() => {
            if (hideTimeoutRef.current) {
              clearTimeout(hideTimeoutRef.current);
              hideTimeoutRef.current = null;
            }
          }}
          onMouseLeave={() => {
            setIsTooltipVisible(false);
            setTimeout(() => setActiveProvider(null), 200);
          }}
        >
          <div className="bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden w-72">
            {/* Arrow - Top (when tooltip is below marker) */}
            {tooltipPlacement === 'bottom' && (
              <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-4 h-4 bg-white rotate-45 border-l border-t border-slate-100"></div>
            )}

            {/* Provider Image */}
            <div className="relative h-28 bg-slate-100">
              <img
                src={activeProvider.coverImage}
                alt={activeProvider.name}
                className="w-full h-full object-cover"
              />
              {activeProvider.featured && (
                <div className="absolute top-2 left-2 bg-gradient-to-r from-amber-400 to-orange-400 text-white px-2 py-0.5 rounded text-xs font-semibold">
                  Featured
                </div>
              )}
              <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-lg flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="text-sm font-semibold text-slate-900">{activeProvider.rating}</span>
                <span className="text-xs text-slate-500">({activeProvider.reviewCount})</span>
              </div>
            </div>

            {/* Provider Info */}
            <div className="p-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3
                    className="font-semibold text-slate-900 hover:text-pool-blue cursor-pointer transition-colors"
                    onClick={() => onMarkerClickRef.current(activeProvider.id)}
                  >
                    {activeProvider.name}
                  </h3>
                  <p className="text-xs text-slate-500">{activeProvider.roleType}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-slate-900">${activeProvider.priceFrom}+</p>
                  <p className="text-xs text-slate-500">starting</p>
                </div>
              </div>

              {/* Services */}
              <div className="flex flex-wrap gap-1 mb-2">
                {activeProvider.services.slice(0, 2).map((service) => (
                  <span
                    key={service.id}
                    className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                  >
                    {service.name}
                  </span>
                ))}
                {activeProvider.services.length > 2 && (
                  <span className="text-xs text-slate-400">
                    +{activeProvider.services.length - 2} more
                  </span>
                )}
              </div>

              {/* Quick Info */}
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                <span>{activeProvider.distance} km away</span>
                <span>•</span>
                <span>{activeProvider.responseTime}</span>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => onMarkerClickRef.current(activeProvider.id)}
                className="w-full py-2 bg-pool-blue text-white text-sm font-semibold rounded-lg hover:bg-pool-dark transition-colors"
              >
                View Profile
              </button>
            </div>

            {/* Arrow - Bottom (when tooltip is above marker) */}
            {tooltipPlacement === 'top' && (
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-white rotate-45 border-r border-b border-slate-100"></div>
            )}
          </div>
        </div>
      )}

      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-100 animate-pulse flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-400">Loading map...</p>
          </div>
        </div>
      )}

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-3 py-2 text-xs z-[1000]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"></div>
            <span className="text-slate-600">Featured</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-5 bg-white border border-slate-200 rounded-full"></div>
            <span className="text-slate-600">Standard</span>
          </div>
        </div>
      </div>
    </div>
  );
}
