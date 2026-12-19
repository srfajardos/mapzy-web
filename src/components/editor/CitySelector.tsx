'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Loader2, Globe } from 'lucide-react';
import { useMapStore } from '@/store/useMapStore';
import { COLOMBIA_CITIES, type City } from '@/data/colombia-cities';

interface RemotePlace {
  name: string;
  subtitle: string;
  displayName: string;
  lat: number;
  lng: number;
}

export default function CitySelector() {
  const flyToLocation = useMapStore((state) => state.flyToLocation);
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [remoteResults, setRemoteResults] = useState<RemotePlace[]>([]);
  const [loadingRemote, setLoadingRemote] = useState(false);

  const localMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) {
      return COLOMBIA_CITIES.filter((c) => c.featured);
    }
    return COLOMBIA_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.department.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchTerm]);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed.length < 3) {
      setRemoteResults([]);
      setLoadingRemote(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoadingRemote(true);
      try {
        const res = await fetch(`/api/geocoding?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          setRemoteResults([]);
          return;
        }
        const data = (await res.json()) as { results?: RemotePlace[] };
        setRemoteResults(Array.isArray(data.results) ? data.results : []);
      } catch {
        // Silenciar abortos o fallos transitorios de geocodificación.
      } finally {
        setLoadingRemote(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  const handleSelectLocal = (city: City) => {
    const subtitle =
      city.department === 'Distrito Capital'
        ? 'DISTRITO CAPITAL · COLOMBIA'
        : `${city.department.toUpperCase()} · COLOMBIA`;
    flyToLocation(city.lat, city.lng, city.zoom ?? 12.8, city.name, subtitle);
    setSearchTerm('');
    setIsOpen(false);
  };

  const handleSelectRemote = (place: RemotePlace) => {
    flyToLocation(place.lat, place.lng, 13.0, place.name, place.subtitle);
    setSearchTerm('');
    setRemoteResults([]);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <label
        htmlFor="city-search-input"
        className="text-[10px] uppercase tracking-[0.18em] text-slate-500 font-bold mb-1.5 block"
      >
        Buscar ciudad, municipio o lugar
      </label>

      <div className="relative group">
        <input
          id="city-search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full p-2.5 pl-9 pr-8 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-[#1a2a44] bg-slate-50 transition-all text-sm text-[#1a2a44]"
          placeholder="Ej. Villa de Leyva, Barichara, Tokio..."
        />
        <Search
          className="absolute left-3 top-3 text-slate-400 group-focus-within:text-[#1a2a44] transition-colors"
          size={15}
        />
        {loadingRemote && (
          <Loader2
            className="absolute right-3 top-3 text-yellow-600 animate-spin"
            size={15}
          />
        )}
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-30 w-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl max-h-80 overflow-y-auto">
            {localMatches.length > 0 && (
              <div className="p-2">
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                  {searchTerm.trim() ? 'Destinos de Colombia' : 'Ciudades y pueblos destacados'}
                </div>
                <ul>
                  {localMatches.map((city) => (
                    <li key={`${city.name}-${city.department}`}>
                      <button
                        type="button"
                        onClick={() => handleSelectLocal(city)}
                        className="w-full text-left px-3 py-2.5 hover:bg-yellow-50/70 rounded-xl flex items-center gap-3 transition-colors"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#1a2a44] text-yellow-400 flex items-center justify-center shrink-0">
                          <MapPin size={13} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#1a2a44] text-xs tracking-tight truncate">
                            {city.name}
                          </div>
                          <div className="text-[10px] text-slate-500 uppercase tracking-wider truncate">
                            {city.department}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {remoteResults.length > 0 && (
              <div className="p-2 border-t border-slate-100">
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1.5">
                  <Globe size={11} /> Búsqueda en mapa global (OpenStreetMap)
                </div>
                <ul>
                  {remoteResults.map((place, idx) => (
                    <li key={`${place.displayName}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => handleSelectRemote(place)}
                        className="w-full text-left px-3 py-2.5 hover:bg-slate-50 rounded-xl flex items-start gap-3 transition-colors"
                      >
                        <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Globe size={13} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-800 text-xs truncate">
                            {place.name}
                          </div>
                          <div className="text-[10px] text-slate-500 line-clamp-1">
                            {place.displayName}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {localMatches.length === 0 && remoteResults.length === 0 && !loadingRemote && (
              <div className="p-6 text-xs text-slate-400 text-center">
                No se encontraron ubicaciones para &ldquo;{searchTerm}&rdquo;.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
