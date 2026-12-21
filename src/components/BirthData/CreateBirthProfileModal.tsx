import React, { useState, useEffect, useRef } from 'react';
import {
  OriasModal,
  OriasInput,
  OriasDatePicker,
  OriasTimePicker,
  OriasCheckbox,
  OriasRadioGroup,
  OriasBanner,
  OriasButton,
  OriasSpinner,
  OriasCard,
  OriasSvgIcon,
  parseOriasTime,
  formatTime24,
} from '@bayuharlanpriangga/orias-ui';
import tzlookup from 'tz-lookup';
import { BirthLocation, BirthProfile, CreateBirthProfileDto, ProfileRelationship } from '../../types/birth-data';

function parseIsoDate(iso: string): Date | null {
  if (!iso) return null;
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatIsoDate(date: Date | null): string {
  if (!date) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface CreateBirthProfileModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (profileDto: CreateBirthProfileDto, editingId?: string) => void;
  initialProfile?: BirthProfile | null;
}

const MAPBOX_TOKEN = (import.meta.env.VITE_MAPBOX_TOKEN as string | undefined)?.trim();

const DEFAULT_LOCATION: BirthLocation = {
  placeName: 'Jakarta',
  country: 'Indonesia',
  latitude: -6.2088,
  longitude: 106.8456,
  timezone: 'Asia/Jakarta',
};

function resolveTimezone(latitude: number, longitude: number, preferred?: string): string {
  if (preferred && preferred.trim()) return preferred.trim();
  try {
    return tzlookup(latitude, longitude);
  } catch {
    return 'UTC';
  }
}

async function geocodeCitiesMapbox(query: string, signal: AbortSignal): Promise<BirthLocation[]> {
  if (!MAPBOX_TOKEN) return [];

  const url =
    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json` +
    `?access_token=${MAPBOX_TOKEN}&autocomplete=true&limit=8&types=place,locality,region`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Mapbox geocoding failed: ${response.status}`);
  }
  const data = await response.json();
  const features: any[] = Array.isArray(data.features) ? data.features : [];

  return features.map((feature) => {
    const [longitude, latitude] = feature.center as [number, number];
    const countryContext = (feature.context || []).find(
      (c: any) => typeof c.id === 'string' && c.id.startsWith('country')
    );
    const country = countryContext?.text || feature.place_name?.split(',').pop()?.trim() || '';

    return {
      placeName: feature.text as string,
      country,
      latitude,
      longitude,
      timezone: resolveTimezone(latitude, longitude),
    } satisfies BirthLocation;
  });
}

async function geocodeCitiesOpenMeteo(query: string, signal: AbortSignal): Promise<BirthLocation[]> {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Open-Meteo geocoding failed: ${response.status}`);
  }
  const data = await response.json();
  const results: any[] = Array.isArray(data.results) ? data.results : [];

  const nameCountryCounts = new Map<string, number>();
  for (const item of results) {
    const key = `${item.name || ''}|${item.country || ''}`.toLowerCase();
    nameCountryCounts.set(key, (nameCountryCounts.get(key) || 0) + 1);
  }

  return results
    .filter((item) => typeof item.latitude === 'number' && typeof item.longitude === 'number')
    .map((item) => {
      const baseName = String(item.name || '').trim();
      const country = String(item.country || item.country_code || '').trim();
      const key = `${baseName}|${country}`.toLowerCase();
      const hasDuplicate = (nameCountryCounts.get(key) || 0) > 1;
      const admin = typeof item.admin1 === 'string' ? item.admin1.trim() : '';
      const placeName = hasDuplicate && admin && admin !== baseName ? `${baseName}, ${admin}` : baseName;

      return {
        placeName,
        country,
        latitude: item.latitude as number,
        longitude: item.longitude as number,
        timezone: resolveTimezone(item.latitude, item.longitude, item.timezone),
      } satisfies BirthLocation;
    });
}

async function geocodeCities(query: string, signal: AbortSignal): Promise<BirthLocation[]> {
  if (MAPBOX_TOKEN) {
    try {
      const mapboxResults = await geocodeCitiesMapbox(query, signal);
      if (mapboxResults.length > 0) return mapboxResults;
    } catch (err: any) {
      if (err?.name === 'AbortError') throw err;
      // Fall through to free Open-Meteo geocoding when Mapbox is unavailable
    }
  }

  return geocodeCitiesOpenMeteo(query, signal);
}

const STEPS = ['Tanggal & Waktu', 'Lokasi Lahir', 'Identitas Profil'];

const RELATIONSHIP_OPTIONS: { value: ProfileRelationship; label: string }[] = [
  { value: 'Myself', label: 'Myself' },
  { value: 'Someone Else', label: 'Someone Else' },
  { value: 'Family', label: 'Family' },
  { value: 'Partner', label: 'Partner' },
  { value: 'Friend', label: 'Friend' },
  { value: 'Other', label: 'Other' },
];

export const CreateBirthProfileModal: React.FC<CreateBirthProfileModalProps> = ({
  open,
  onClose,
  onSave,
  initialProfile,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  // Step 1: Date & Time
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [isTimeUnknown, setIsTimeUnknown] = useState(false);

  // Step 2: Location
  const [selectedLocation, setSelectedLocation] = useState<BirthLocation | null>(null);
  const [customPlace, setCustomPlace] = useState('');
  const [customCountry, setCustomCountry] = useState('');
  const [customLat, setCustomLat] = useState('');
  const [customLon, setCustomLon] = useState('');
  const [useCustomLocation, setUseCustomLocation] = useState(false);

  // Mapbox live city search
  const [cityInput, setCityInput] = useState('');
  const [cityOptions, setCityOptions] = useState<BirthLocation[]>([]);
  const [isSearchingCity, setIsSearchingCity] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [citySearchError, setCitySearchError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Step 3: Identity & Relationship
  const [profileName, setProfileName] = useState('');
  const [relationship, setRelationship] = useState<ProfileRelationship>('Myself');

  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProfile) {
      setBirthDate(initialProfile.birthDate);
      setIsTimeUnknown(initialProfile.isTimeUnknown);
      setBirthTime(initialProfile.birthTime || '');
      setProfileName(initialProfile.name);
      setRelationship(initialProfile.relationship);

      const existingLocation: BirthLocation = {
        placeName: initialProfile.birthPlace,
        country: initialProfile.country,
        latitude: initialProfile.latitude,
        longitude: initialProfile.longitude,
        timezone: initialProfile.timezone,
      };
      setSelectedLocation(existingLocation);
      setCityOptions([existingLocation]);
      setCityInput(`${existingLocation.placeName}, ${existingLocation.country}`);
      setUseCustomLocation(false);
      setCustomPlace('');
      setCustomCountry('');
      setCustomLat('');
      setCustomLon('');
    } else {
      setBirthDate('');
      setBirthTime('');
      setIsTimeUnknown(false);
      setSelectedLocation(null);
      setCustomPlace('');
      setCustomCountry('');
      setCustomLat('');
      setCustomLon('');
      setUseCustomLocation(false);
      setProfileName('');
      setRelationship('Myself');
      setCityInput('');
      setCityOptions([]);
      setCitySearchError(null);
    }
    setCityDropdownOpen(false);
    setActiveStep(0);
    setValidationError(null);
  }, [initialProfile, open]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const query = cityInput.trim();
    if (selectedLocation && query === `${selectedLocation.placeName}, ${selectedLocation.country}`) {
      return;
    }

    if (query.length < 2) {
      setCityOptions([]);
      setIsSearchingCity(false);
      setCitySearchError(null);
      return;
    }

    debounceRef.current = setTimeout(() => {
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsSearchingCity(true);
      setCitySearchError(null);
      setCityDropdownOpen(true);

      geocodeCities(query, controller.signal)
        .then((results) => {
          setCityOptions(results);
        })
        .catch((err) => {
          if (err?.name === 'AbortError') return;
          setCitySearchError('Could not reach city search. You can enter a custom location instead.');
        })
        .finally(() => {
          setIsSearchingCity(false);
        });
    }, 350);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityInput]);

  const handleNext = () => {
    setValidationError(null);

    if (activeStep === 0) {
      if (!birthDate) {
        setValidationError('Harap tentukan tanggal lahir yang valid.');
        return;
      }
      if (!isTimeUnknown && !birthTime) {
        setValidationError('Harap masukkan waktu lahir atau centang "Saya tidak mengetahui waktu lahir".');
        return;
      }
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (useCustomLocation && (!customPlace.trim() || !customCountry.trim())) {
        setValidationError('Harap isi nama kota/tempat dan negara.');
        return;
      }
      if (useCustomLocation) {
        const lat = Number(customLat);
        const lon = Number(customLon);
        if (
          customLat.trim() === '' ||
          customLon.trim() === '' ||
          Number.isNaN(lat) ||
          Number.isNaN(lon) ||
          lat < -90 ||
          lat > 90 ||
          lon < -180 ||
          lon > 180
        ) {
          setValidationError(
            'Harap isi koordinat Latitude (-90 s/d 90) dan Longitude (-180 s/d 180) yang valid agar perhitungan Ascendant, House, dan Timezone akurat.'
          );
          return;
        }
      }
      if (!useCustomLocation && !selectedLocation) {
        setValidationError('Harap pilih lokasi lahir dari daftar pencarian.');
        return;
      }
      setActiveStep(2);
    }
  };

  const handleBack = () => {
    setValidationError(null);
    setActiveStep((prev) => Math.max(0, prev - 1));
  };

  const handleSave = () => {
    if (!profileName.trim()) {
      setValidationError('Harap masukkan nama untuk profil ini.');
      return;
    }

    const parsedCustomLat = Number(customLat);
    const parsedCustomLon = Number(customLon);
    const location: BirthLocation = useCustomLocation
      ? {
          placeName: customPlace.trim(),
          country: customCountry.trim(),
          latitude: parsedCustomLat,
          longitude: parsedCustomLon,
          timezone: resolveTimezone(parsedCustomLat, parsedCustomLon),
        }
      : selectedLocation || DEFAULT_LOCATION;

    const dto: CreateBirthProfileDto = {
      name: profileName.trim(),
      relationship,
      birthDate,
      // CRITICAL RULE: Unknown time MUST stay strictly null, never 00:00
      birthTime: isTimeUnknown ? null : birthTime,
      isTimeUnknown,
      birthPlace: location.placeName,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    };

    onSave(dto, initialProfile?.id);
    onClose();
  };

  return (
    <OriasModal
      open={open}
      onClose={onClose}
      title={initialProfile ? 'Edit Birth Profile' : 'Create Birth Profile'}
      subtitle="Data astronomis yang akurat untuk semua kalkulasi sistem metafisika"
      size="md"
      footer={
        <div className="flex items-center justify-between gap-3">
          <OriasButton variant="outline" size="sm" onClick={onClose}>
            Batal
          </OriasButton>
          <div className="flex items-center gap-2.5">
            {activeStep > 0 && (
              <OriasButton variant="outline" size="sm" onClick={handleBack}>
                Kembali
              </OriasButton>
            )}
            {activeStep < STEPS.length - 1 ? (
              <OriasButton variant="primary" size="sm" onClick={handleNext}>
                Lanjut
              </OriasButton>
            ) : (
              <OriasButton variant="primary" size="sm" onClick={handleSave}>
                Simpan Profil
              </OriasButton>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Orias Crystal Stepper */}
        <ol className="grid grid-cols-3 gap-2">
          {STEPS.map((label, idx) => {
            const isCompleted = activeStep > idx;
            const isActive = activeStep === idx;
            return (
              <li key={label} className="flex flex-col items-center text-center">
                <div className="flex w-full items-center">
                  <div
                    className={`h-[2px] flex-1 transition-colors ${
                      idx === 0
                        ? 'bg-transparent'
                        : isCompleted || isActive
                          ? 'bg-[#5227CC]'
                          : 'bg-[#D4DBE6]'
                    }`}
                  />
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-all ${
                      isCompleted
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isActive
                          ? 'bg-gradient-to-br from-[#5227CC] to-[#49A6F2] text-white shadow-[0_4px_14px_rgba(82,39,204,0.3)]'
                          : 'border border-[#D4DBE6] bg-[#F4F5F8] text-[#545A6E]'
                    }`}
                  >
                    {isCompleted ? <OriasSvgIcon id="check-bezel" size={14} className="text-white" /> : idx + 1}
                  </div>
                  <div
                    className={`h-[2px] flex-1 transition-colors ${
                      idx === STEPS.length - 1
                        ? 'bg-transparent'
                        : isCompleted
                          ? 'bg-[#5227CC]'
                          : 'bg-[#D4DBE6]'
                    }`}
                  />
                </div>
                <span
                  className={`mt-1.5 text-[11px] font-semibold leading-tight ${
                    isActive
                      ? 'text-[#5227CC]'
                      : isCompleted
                        ? 'text-emerald-700'
                        : 'text-[#545A6E]'
                  }`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        {validationError && (
          <OriasBanner tone="danger" title="Validasi Data" message={validationError} />
        )}

        {/* STEP 1: BIRTH DATE & TIME */}
        {activeStep === 0 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5227CC]">
                <OriasSvgIcon id="calendar" size={14} active />
                Date of Birth
              </div>
              <OriasDatePicker
                mode="single"
                size="sm"
                value={parseIsoDate(birthDate)}
                onChange={(d) => setBirthDate(formatIsoDate(d))}
                placeholder="Pilih tanggal lahir..."
                clearable
                ariaLabel="Date of Birth"
              />
              <p className="text-xs text-[#545A6E]">Hari, bulan, dan tahun kelahiran</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A549E]">
                <OriasSvgIcon id="clock" size={14} active />
                Time of Birth
              </div>
              <OriasTimePicker
                size="sm"
                value={isTimeUnknown ? null : parseOriasTime(birthTime)}
                onChange={(t) => setBirthTime(t ? formatTime24(t) : '')}
                format="24h"
                minuteStep={1}
                showPresets
                clearable
                disabled={isTimeUnknown}
                placeholder="Pilih waktu lahir (HH:MM)..."
                ariaLabel="Time of Birth"
              />
              <p className="text-xs text-[#545A6E]">
                {isTimeUnknown
                  ? 'Waktu ditandai tidak diketahui (null). Ascendant & House cusps akan menyesuaikan.'
                  : 'Format 24 jam (HH:MM) dengan presisi 1 menit'}
              </p>
            </div>

            <OriasCheckbox
              variant="card"
              checked={isTimeUnknown}
              onChange={(checked) => setIsTimeUnknown(checked)}
              label="I don't know my birth time"
              description="Waktu lahir akan disimpan sebagai null secara eksplisit, bukan 00:00."
            />
          </div>
        )}

        {/* STEP 2: BIRTH PLACE */}
        {activeStep === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5227CC]">
              <OriasSvgIcon id="compass" size={14} active />
              Location Coordinates &amp; Timezone
            </div>

            {!useCustomLocation ? (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="birth-city-search"
                    className="block text-xs font-semibold text-[#1A1429]"
                  >
                    Cari atau pilih kota kelahiran
                  </label>
                  <div className="relative">
                    <OriasInput
                      id="birth-city-search"
                      placeholder="Ketik nama kota... (min. 2 huruf)"
                      value={cityInput}
                      onFocus={() => {
                        if (cityOptions.length > 0) setCityDropdownOpen(true);
                      }}
                      onChange={(e) => {
                        setCityInput(e.target.value);
                        if (selectedLocation) setSelectedLocation(null);
                        setCityDropdownOpen(true);
                      }}
                      className="pr-10"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center justify-center text-[#545A6E]">
                      {isSearchingCity ? (
                        <OriasSpinner size="sm" />
                      ) : (
                        <OriasSvgIcon id="search" size={16} />
                      )}
                    </div>
                  </div>

                  {cityDropdownOpen && cityInput.trim().length >= 2 && (
                    <div className="orias-dropdown-prism relative z-20 mt-2 max-h-56 overflow-y-auto rounded-2xl border border-[#D4DBE6] bg-white p-1.5 shadow-[0_14px_34px_rgba(26,20,41,0.12)]">
                      {isSearchingCity ? (
                        <div className="flex items-center justify-center gap-2.5 py-4 text-xs font-medium text-[#545A6E]">
                          <OriasSpinner size="sm" />
                          Mencari koordinat kota...
                        </div>
                      ) : cityOptions.length === 0 ? (
                        <p className="px-3 py-3 text-xs text-[#545A6E]">
                          Kota tidak ditemukan. Coba ejaan lain atau gunakan lokasi kustom.
                        </p>
                      ) : (
                        <ul className="space-y-1">
                          {cityOptions.map((option) => (
                            <li key={`${option.placeName}-${option.latitude}-${option.longitude}`}>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedLocation(option);
                                  setCityInput(`${option.placeName}, ${option.country}`);
                                  setCityDropdownOpen(false);
                                }}
                                className="flex w-full flex-col rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#EFEAFE]"
                              >
                                <span className="text-sm font-semibold text-[#1A1429]">
                                  {option.placeName}, {option.country}
                                </span>
                                <span className="font-mono text-[11px] tabular-nums text-[#545A6E]">
                                  Lat {option.latitude.toFixed(2)}° · Lon {option.longitude.toFixed(2)}° · {option.timezone}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>

                {citySearchError && (
                  <OriasBanner tone="warning" title="Pencarian Kota" message={citySearchError} />
                )}

                {selectedLocation && (
                  <div className="rounded-2xl border border-emerald-300/80 bg-emerald-50/70 px-4 py-3">
                    <p className="text-sm font-bold text-emerald-900">
                      {selectedLocation.placeName}, {selectedLocation.country}
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-emerald-700">
                      {selectedLocation.latitude.toFixed(4)}° N, {selectedLocation.longitude.toFixed(4)}° E · {selectedLocation.timezone}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setUseCustomLocation(true)}
                  className="text-xs font-semibold text-[#5227CC] underline-offset-4 hover:underline"
                >
                  Tidak menemukan kota Anda? Masukkan lokasi kustom
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <OriasInput
                  label="Kota / Tempat"
                  value={customPlace}
                  onChange={(e) => setCustomPlace(e.target.value)}
                  placeholder="Contoh: Kyoto"
                />
                <OriasInput
                  label="Negara"
                  value={customCountry}
                  onChange={(e) => setCustomCountry(e.target.value)}
                  placeholder="Contoh: Japan"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <OriasInput
                    type="number"
                    step="0.0001"
                    label="Latitude (-90 s/d 90)"
                    value={customLat}
                    onChange={(e) => setCustomLat(e.target.value)}
                    placeholder="Contoh: -6.2088"
                  />
                  <OriasInput
                    type="number"
                    step="0.0001"
                    label="Longitude (-180 s/d 180)"
                    value={customLon}
                    onChange={(e) => setCustomLon(e.target.value)}
                    placeholder="Contoh: 106.8456"
                  />
                </div>
                {customLat.trim() !== '' &&
                  customLon.trim() !== '' &&
                  !Number.isNaN(Number(customLat)) &&
                  !Number.isNaN(Number(customLon)) &&
                  Math.abs(Number(customLat)) <= 90 &&
                  Math.abs(Number(customLon)) <= 180 && (
                    <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 font-mono text-xs text-emerald-800">
                      Timezone terdeteksi otomatis: {resolveTimezone(Number(customLat), Number(customLon))}
                    </p>
                  )}
                <button
                  type="button"
                  onClick={() => setUseCustomLocation(false)}
                  className="text-xs font-semibold text-[#0A549E] underline-offset-4 hover:underline"
                >
                  ← Kembali ke pencarian kota otomatis
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: NAME & RELATIONSHIP */}
        {activeStep === 2 && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5227CC]">
                <OriasSvgIcon id="users" size={14} active />
                Profile Name
              </div>
              <OriasInput
                label="Nama Lengkap atau Panggilan"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Contoh: Bayu, Elena Vance"
                helperText="Digunakan untuk penamaan chart dan vibrasi akustik Numerologi"
              />
            </div>

            <OriasRadioGroup
              name="profile-relationship"
              legend="Profil kelahiran ini untuk siapa?"
              value={relationship}
              options={RELATIONSHIP_OPTIONS}
              onChange={(next) => setRelationship(next)}
              variant="card"
              columns={3}
            />

            <OriasCard className="p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5227CC]">
                Konfirmasi Integritas Data
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-[#545A6E]">Tanggal Lahir</p>
                  <p className="font-mono font-semibold tabular-nums text-[#1A1429]">
                    {birthDate}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#545A6E]">Waktu Lahir</p>
                  <p
                    className={`font-semibold ${
                      isTimeUnknown
                        ? 'italic text-[#B45309]'
                        : 'font-mono tabular-nums text-[#1A1429]'
                    }`}
                  >
                    {isTimeUnknown ? 'Explicitly Unknown (null)' : birthTime}
                  </p>
                </div>
              </div>
            </OriasCard>
          </div>
        )}
      </div>
    </OriasModal>
  );
};
