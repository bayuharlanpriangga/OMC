import tzlookup from 'tz-lookup';
import type {
  BirthLocation,
  BirthProfile,
  CreateBirthProfileDto,
  ProfileRelationship,
  UpdateBirthProfileDto,
} from '../types/birth-data';
import type { AstrologyChartTypeId, SystemId } from '../types/systems';

export type AiWebAction =
  | {
      type: 'CREATE_PROFILE';
      profile: {
        name: string;
        relationship?: ProfileRelationship;
        birthDate: string;
        birthTime?: string | null;
        isTimeUnknown?: boolean;
        birthPlace: string;
        country?: string;
        latitude?: number;
        longitude?: number;
        timezone?: string;
      };
    }
  | {
      type: 'UPDATE_PROFILE';
      profileId?: string;
      profileName?: string;
      updates: {
        name?: string;
        relationship?: ProfileRelationship;
        birthDate?: string;
        birthTime?: string | null;
        isTimeUnknown?: boolean;
        birthPlace?: string;
        country?: string;
      };
    }
  | {
      type: 'GENERATE_CHART';
      systemId: SystemId;
      astrologyChartTypeId?: AstrologyChartTypeId;
      profileId?: string;
      profileName?: string;
      settings?: Record<string, any>;
    }
  | {
      type: 'CREATE_AND_GENERATE_CHART';
      profile: {
        name: string;
        relationship?: ProfileRelationship;
        birthDate: string;
        birthTime?: string | null;
        isTimeUnknown?: boolean;
        birthPlace: string;
        country?: string;
        latitude?: number;
        longitude?: number;
        timezone?: string;
      };
      systemId: SystemId;
      astrologyChartTypeId?: AstrologyChartTypeId;
      settings?: Record<string, any>;
    }
  | {
      type: 'NAVIGATE_PAGE';
      tab: 'home' | 'library' | 'result';
      libraryCategory?: SystemId;
    }
  | {
      type: 'OPEN_MODAL';
      modal: 'birth-data' | 'generate-wizard' | 'account';
      systemId?: SystemId;
    };

export interface AiActionExecutionResult {
  success: boolean;
  summary: string;
}

export interface AiWebActionHandlers {
  getProfiles: () => BirthProfile[];
  createProfile: (dto: CreateBirthProfileDto) => BirthProfile;
  updateProfile: (dto: UpdateBirthProfileDto) => BirthProfile;
  generateChart: (params: {
    systemId: SystemId;
    astrologyChartTypeId?: AstrologyChartTypeId;
    profile: BirthProfile;
    settings?: Record<string, any>;
  }) => Promise<{ ok: boolean; message: string }>;
  navigateToTab: (tab: 'home' | 'library' | 'result', libraryCategory?: SystemId) => void;
  openModal: (modal: 'birth-data' | 'generate-wizard' | 'account', systemId?: SystemId) => void;
}

const VALID_SYSTEM_IDS: readonly SystemId[] = [
  'astrology',
  'human-design',
  'numerology',
  'bazi',
  'zi-wei-dou-shu',
  'tzolkin',
];

const VALID_ASTROLOGY_TYPES: readonly AstrologyChartTypeId[] = [
  'natal',
  'draconic',
  'solar-return',
  'lunar-return',
  'progressed',
];

const VALID_RELATIONSHIPS: readonly ProfileRelationship[] = [
  'Myself',
  'Someone Else',
  'Family',
  'Partner',
  'Friend',
  'Other',
];

const BUILTIN_CITIES: Record<string, BirthLocation> = {
  jakarta: { placeName: 'Jakarta', country: 'Indonesia', latitude: -6.2088, longitude: 106.8456, timezone: 'Asia/Jakarta' },
  surabaya: { placeName: 'Surabaya', country: 'Indonesia', latitude: -7.2575, longitude: 112.7521, timezone: 'Asia/Jakarta' },
  bandung: { placeName: 'Bandung', country: 'Indonesia', latitude: -6.9175, longitude: 107.6191, timezone: 'Asia/Jakarta' },
  medan: { placeName: 'Medan', country: 'Indonesia', latitude: 3.5952, longitude: 98.6722, timezone: 'Asia/Jakarta' },
  semarang: { placeName: 'Semarang', country: 'Indonesia', latitude: -6.9667, longitude: 110.4167, timezone: 'Asia/Jakarta' },
  makassar: { placeName: 'Makassar', country: 'Indonesia', latitude: -5.1477, longitude: 119.4327, timezone: 'Asia/Makassar' },
  yogyakarta: { placeName: 'Yogyakarta', country: 'Indonesia', latitude: -7.7956, longitude: 110.3695, timezone: 'Asia/Jakarta' },
  jogja: { placeName: 'Yogyakarta', country: 'Indonesia', latitude: -7.7956, longitude: 110.3695, timezone: 'Asia/Jakarta' },
  denpasar: { placeName: 'Denpasar', country: 'Indonesia', latitude: -8.6705, longitude: 115.2126, timezone: 'Asia/Makassar' },
  bali: { placeName: 'Denpasar', country: 'Indonesia', latitude: -8.6705, longitude: 115.2126, timezone: 'Asia/Makassar' },
  palembang: { placeName: 'Palembang', country: 'Indonesia', latitude: -2.9761, longitude: 104.7754, timezone: 'Asia/Jakarta' },
  malang: { placeName: 'Malang', country: 'Indonesia', latitude: -7.9666, longitude: 112.6326, timezone: 'Asia/Jakarta' },
  solo: { placeName: 'Surakarta', country: 'Indonesia', latitude: -7.5755, longitude: 110.8243, timezone: 'Asia/Jakarta' },
  surakarta: { placeName: 'Surakarta', country: 'Indonesia', latitude: -7.5755, longitude: 110.8243, timezone: 'Asia/Jakarta' },
  bogor: { placeName: 'Bogor', country: 'Indonesia', latitude: -6.5971, longitude: 106.806, timezone: 'Asia/Jakarta' },
  depok: { placeName: 'Depok', country: 'Indonesia', latitude: -6.4025, longitude: 106.7942, timezone: 'Asia/Jakarta' },
  tangerang: { placeName: 'Tangerang', country: 'Indonesia', latitude: -6.1783, longitude: 106.6319, timezone: 'Asia/Jakarta' },
  bekasi: { placeName: 'Bekasi', country: 'Indonesia', latitude: -6.2383, longitude: 106.9756, timezone: 'Asia/Jakarta' },
  balikpapan: { placeName: 'Balikpapan', country: 'Indonesia', latitude: -1.2379, longitude: 116.8529, timezone: 'Asia/Makassar' },
  banjarmasin: { placeName: 'Banjarmasin', country: 'Indonesia', latitude: -3.3194, longitude: 114.5908, timezone: 'Asia/Makassar' },
  manado: { placeName: 'Manado', country: 'Indonesia', latitude: 1.4748, longitude: 124.8421, timezone: 'Asia/Makassar' },
  jayapura: { placeName: 'Jayapura', country: 'Indonesia', latitude: -2.5916, longitude: 140.669, timezone: 'Asia/Jayapura' },
  singapore: { placeName: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198, timezone: 'Asia/Singapore' },
  'kuala lumpur': { placeName: 'Kuala Lumpur', country: 'Malaysia', latitude: 3.139, longitude: 101.6869, timezone: 'Asia/Kuala_Lumpur' },
  tokyo: { placeName: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503, timezone: 'Asia/Tokyo' },
  seoul: { placeName: 'Seoul', country: 'South Korea', latitude: 37.5665, longitude: 126.978, timezone: 'Asia/Seoul' },
  london: { placeName: 'London', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276, timezone: 'Europe/London' },
  'new york': { placeName: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006, timezone: 'America/New_York' },
  sydney: { placeName: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093, timezone: 'Australia/Sydney' },
};

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined;

function safeTimezone(lat: number, lon: number, fallback = 'UTC'): string {
  try {
    return tzlookup(lat, lon) || fallback;
  } catch {
    return fallback;
  }
}

export async function resolveBirthLocation(
  birthPlace: string,
  countryHint?: string,
  explicitCoords?: { latitude?: number; longitude?: number; timezone?: string }
): Promise<BirthLocation> {
  const cleanPlace = birthPlace.trim();
  const cleanCountry = (countryHint || '').trim();

  if (
    typeof explicitCoords?.latitude === 'number' &&
    typeof explicitCoords?.longitude === 'number' &&
    !Number.isNaN(explicitCoords.latitude) &&
    !Number.isNaN(explicitCoords.longitude) &&
    (explicitCoords.latitude !== 0 || explicitCoords.longitude !== 0)
  ) {
    return {
      placeName: cleanPlace,
      country: cleanCountry || 'Indonesia',
      latitude: explicitCoords.latitude,
      longitude: explicitCoords.longitude,
      timezone: explicitCoords.timezone || safeTimezone(explicitCoords.latitude, explicitCoords.longitude),
    };
  }

  const query = cleanCountry ? `${cleanPlace}, ${cleanCountry}` : cleanPlace;

  // 1. Try Mapbox geocoding if token is available
  if (MAPBOX_TOKEN) {
    try {
      const url =
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json` +
        `?access_token=${MAPBOX_TOKEN}&limit=1&types=place,locality,region`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const feature = data?.features?.[0];
        if (feature?.center?.length === 2) {
          const [longitude, latitude] = feature.center as [number, number];
          const countryCtx = (feature.context || []).find(
            (c: any) => typeof c.id === 'string' && c.id.startsWith('country')
          );
          const country =
            countryCtx?.text ||
            cleanCountry ||
            feature.place_name?.split(',').pop()?.trim() ||
            'Indonesia';
          return {
            placeName: feature.text || cleanPlace,
            country,
            latitude,
            longitude,
            timezone: safeTimezone(latitude, longitude),
          };
        }
      }
    } catch {
      // Fall through to Nominatim / built-in catalog
    }
  }

  // 2. Try OpenStreetMap Nominatim public geocoder
  try {
    const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&q=${encodeURIComponent(query)}`;
    const res = await fetch(nomUrl, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const items = await res.json();
      const first = Array.isArray(items) ? items[0] : null;
      if (first && first.lat && first.lon) {
        const latitude = Number(first.lat);
        const longitude = Number(first.lon);
        if (!Number.isNaN(latitude) && !Number.isNaN(longitude)) {
          const country = first.address?.country || cleanCountry || 'Indonesia';
          const placeName =
            first.address?.city ||
            first.address?.town ||
            first.address?.municipality ||
            first.address?.county ||
            first.name ||
            cleanPlace;
          return {
            placeName,
            country,
            latitude,
            longitude,
            timezone: safeTimezone(latitude, longitude),
          };
        }
      }
    }
  } catch {
    // Fall through to built-in city table
  }

  // 3. Built-in offline city dictionary fallback
  const normalizedKey = cleanPlace.toLowerCase().split(',')[0].trim();
  const builtin = BUILTIN_CITIES[normalizedKey];
  if (builtin) {
    return builtin;
  }

  return {
    placeName: cleanPlace,
    country: cleanCountry || 'Indonesia',
    latitude: -6.2088,
    longitude: 106.8456,
    timezone: 'Asia/Jakarta',
  };
}

function normalizeBirthDate(raw: string): string | null {
  const trimmed = raw.trim();
  const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  const dmyMatch = trimmed.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dmyMatch) {
    const [, d, m, y] = dmyMatch;
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
  }
  return null;
}

function normalizeBirthTime(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = trimmed.match(/^(\d{1,2})[:.](\d{2})$/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function normalizeSystemId(raw?: string): SystemId | null {
  if (!raw) return null;
  const lower = raw.trim().toLowerCase().replace(/\s+/g, '-');
  if ((VALID_SYSTEM_IDS as readonly string[]).includes(lower)) {
    return lower as SystemId;
  }
  if (lower.includes('astro')) return 'astrology';
  if (lower.includes('human') || lower === 'hd') return 'human-design';
  if (lower.includes('numer')) return 'numerology';
  if (lower.includes('bazi') || lower.includes('ba-zi') || lower.includes('four-pillar')) return 'bazi';
  if (lower.includes('ziwei') || lower.includes('zi-wei') || lower.includes('zwds')) return 'zi-wei-dou-shu';
  if (lower.includes('tzolkin') || lower.includes('maya')) return 'tzolkin';
  return null;
}

function normalizeAstrologyType(raw?: string): AstrologyChartTypeId {
  if (!raw) return 'natal';
  const lower = raw.trim().toLowerCase().replace(/\s+/g, '-');
  if ((VALID_ASTROLOGY_TYPES as readonly string[]).includes(lower)) {
    return lower as AstrologyChartTypeId;
  }
  return 'natal';
}

function normalizeRelationship(raw?: string): ProfileRelationship {
  if (raw && (VALID_RELATIONSHIPS as readonly string[]).includes(raw)) {
    return raw as ProfileRelationship;
  }
  return 'Myself';
}

/**
 * Extracts structured `[[METAPHYSICA_ACTION]]...[[/METAPHYSICA_ACTION]]` blocks from
 * an LLM response and returns both the clean human-readable text and parsed actions.
 */
export function parseAiWebActions(rawResponse: string): {
  cleanText: string;
  actions: AiWebAction[];
} {
  const actions: AiWebAction[] = [];
  const blockRegex =
    /(?:```(?:json)?\s*)?\[\[METAPHYSICA_ACTION\]\]([\s\S]*?)\[\[\/METAPHYSICA_ACTION\]\](?:\s*```)?/gi;

  const cleanText = rawResponse
    .replace(blockRegex, (_full, jsonPayload: string) => {
      const cleanedJson = jsonPayload
        .replace(/^```(?:json)?/i, '')
        .replace(/```$/i, '')
        .trim();
      try {
        const parsed = JSON.parse(cleanedJson);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (item && typeof item === 'object' && typeof item.type === 'string') {
              actions.push(item as AiWebAction);
            }
          }
        } else if (parsed && typeof parsed === 'object' && typeof parsed.type === 'string') {
          actions.push(parsed as AiWebAction);
        }
      } catch (err) {
        console.warn('Failed to parse METAPHYSICA_ACTION payload:', err);
      }
      return '';
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { cleanText, actions };
}

function findMatchingProfile(
  profiles: BirthProfile[],
  profileId?: string,
  profileName?: string
): BirthProfile | null {
  if (profileId) {
    const byId = profiles.find((p) => p.id === profileId);
    if (byId) return byId;
  }
  if (profileName) {
    const target = profileName.trim().toLowerCase();
    const exact = profiles.find((p) => p.name.trim().toLowerCase() === target);
    if (exact) return exact;
    const partial = profiles.find((p) => p.name.trim().toLowerCase().includes(target));
    if (partial) return partial;
  }
  return profiles[0] ?? null;
}

async function buildCreateProfileDto(input: {
  name: string;
  relationship?: ProfileRelationship;
  birthDate: string;
  birthTime?: string | null;
  isTimeUnknown?: boolean;
  birthPlace: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
}): Promise<{ dto?: CreateBirthProfileDto; error?: string }> {
  const name = (input.name || '').trim();
  if (!name) return { error: 'Nama profil belum lengkap.' };

  const birthDate = normalizeBirthDate(input.birthDate || '');
  if (!birthDate) {
    return { error: `Format tanggal lahir "${input.birthDate}" belum valid (gunakan YYYY-MM-DD).` };
  }

  const birthPlace = (input.birthPlace || '').trim();
  if (!birthPlace) {
    return { error: 'Kota/tempat lahir belum diisi.' };
  }

  const normalizedTime = normalizeBirthTime(input.birthTime);
  // CRITICAL RULE: Unknown birth time MUST stay strictly null (never 00:00 unless explicitly given)
  const isTimeUnknown = Boolean(input.isTimeUnknown) || !normalizedTime;

  const location = await resolveBirthLocation(birthPlace, input.country, {
    latitude: input.latitude,
    longitude: input.longitude,
    timezone: input.timezone,
  });

  return {
    dto: {
      name,
      relationship: normalizeRelationship(input.relationship),
      birthDate,
      birthTime: isTimeUnknown ? null : normalizedTime,
      isTimeUnknown,
      birthPlace: location.placeName,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: location.timezone,
    },
  };
}

export async function executeAiWebActions(
  actions: readonly AiWebAction[],
  handlers: AiWebActionHandlers
): Promise<AiActionExecutionResult[]> {
  const results: AiActionExecutionResult[] = [];
  let lastCreatedProfile: BirthProfile | null = null;

  for (const action of actions) {
    try {
      switch (action.type) {
        case 'CREATE_PROFILE': {
          const built = await buildCreateProfileDto(action.profile);
          if (!built.dto) {
            results.push({ success: false, summary: built.error || 'Data profil belum lengkap.' });
            break;
          }
          const created = handlers.createProfile(built.dto);
          lastCreatedProfile = created;
          results.push({
            success: true,
            summary: `Profil lahir "${created.name}" (${created.birthDate}, ${created.birthPlace}, ${created.timezone}) berhasil disimpan.`,
          });
          break;
        }

        case 'UPDATE_PROFILE': {
          const target = findMatchingProfile(
            handlers.getProfiles(),
            action.profileId,
            action.profileName
          );
          if (!target) {
            results.push({ success: false, summary: 'Profil yang ingin diperbarui tidak ditemukan.' });
            break;
          }

          const updates: UpdateBirthProfileDto = { id: target.id };
          if (action.updates.name?.trim()) updates.name = action.updates.name.trim();
          if (action.updates.relationship) {
            updates.relationship = normalizeRelationship(action.updates.relationship);
          }
          if (action.updates.birthDate) {
            const normDate = normalizeBirthDate(action.updates.birthDate);
            if (normDate) updates.birthDate = normDate;
          }
          if (action.updates.isTimeUnknown === true) {
            updates.isTimeUnknown = true;
            updates.birthTime = null;
          } else if (action.updates.birthTime !== undefined) {
            const normTime = normalizeBirthTime(action.updates.birthTime);
            if (normTime) {
              updates.isTimeUnknown = false;
              updates.birthTime = normTime;
            }
          }
          if (action.updates.birthPlace?.trim()) {
            const loc = await resolveBirthLocation(
              action.updates.birthPlace,
              action.updates.country || target.country
            );
            updates.birthPlace = loc.placeName;
            updates.country = loc.country;
            updates.latitude = loc.latitude;
            updates.longitude = loc.longitude;
            updates.timezone = loc.timezone;
          }

          const updated = handlers.updateProfile(updates);
          lastCreatedProfile = updated;
          results.push({
            success: true,
            summary: `Profil "${updated.name}" berhasil diperbarui.`,
          });
          break;
        }

        case 'CREATE_AND_GENERATE_CHART': {
          const systemId = normalizeSystemId(action.systemId);
          if (!systemId) {
            results.push({
              success: false,
              summary: `Sistem metafisika "${action.systemId}" tidak dikenali.`,
            });
            break;
          }
          const built = await buildCreateProfileDto(action.profile);
          if (!built.dto) {
            results.push({ success: false, summary: built.error || 'Data profil belum lengkap.' });
            break;
          }
          const created = handlers.createProfile(built.dto);
          lastCreatedProfile = created;

          const gen = await handlers.generateChart({
            systemId,
            astrologyChartTypeId:
              systemId === 'astrology'
                ? normalizeAstrologyType(action.astrologyChartTypeId)
                : undefined,
            profile: created,
            settings: action.settings,
          });
          results.push({
            success: gen.ok,
            summary: gen.ok
              ? `Profil "${created.name}" (${created.birthPlace}) tersimpan & ${gen.message}`
              : `Profil "${created.name}" tersimpan, namun chart belum dapat dibuat: ${gen.message}`,
          });
          break;
        }

        case 'GENERATE_CHART': {
          const systemId = normalizeSystemId(action.systemId);
          if (!systemId) {
            results.push({
              success: false,
              summary: `Sistem metafisika "${action.systemId}" tidak dikenali.`,
            });
            break;
          }
          const profile =
            lastCreatedProfile &&
            (!action.profileId &&
              (!action.profileName ||
                lastCreatedProfile.name.toLowerCase() === action.profileName.toLowerCase()))
              ? lastCreatedProfile
              : findMatchingProfile(handlers.getProfiles(), action.profileId, action.profileName);

          if (!profile) {
            results.push({
              success: false,
              summary: 'Belum ada profil lahir tersimpan. Mohon lengkapi data kelahiran terlebih dahulu.',
            });
            break;
          }

          const gen = await handlers.generateChart({
            systemId,
            astrologyChartTypeId:
              systemId === 'astrology'
                ? normalizeAstrologyType(action.astrologyChartTypeId)
                : undefined,
            profile,
            settings: action.settings,
          });
          results.push({ success: gen.ok, summary: gen.message });
          break;
        }

        case 'NAVIGATE_PAGE': {
          const category = action.libraryCategory
            ? normalizeSystemId(action.libraryCategory) ?? undefined
            : undefined;
          handlers.navigateToTab(action.tab, category);
          results.push({
            success: true,
            summary:
              action.tab === 'library'
                ? `Membuka halaman Library${category ? ` (${category})` : ''}.`
                : action.tab === 'result'
                  ? 'Membuka halaman hasil chart aktif.'
                  : 'Kembali ke halaman Beranda.',
          });
          break;
        }

        case 'OPEN_MODAL': {
          const sys = action.systemId ? normalizeSystemId(action.systemId) ?? undefined : undefined;
          handlers.openModal(action.modal, sys);
          results.push({
            success: true,
            summary:
              action.modal === 'birth-data'
                ? 'Membuka pengelola profil lahir.'
                : action.modal === 'generate-wizard'
                  ? 'Membuka wizard kalkulasi chart.'
                  : 'Membuka pengaturan akun.',
          });
          break;
        }
      }
    } catch (err: any) {
      results.push({
        success: false,
        summary: err?.message || 'Gagal menjalankan aksi di halaman web.',
      });
    }
  }

  return results;
}
