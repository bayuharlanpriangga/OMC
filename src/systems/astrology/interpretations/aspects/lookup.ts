import { AspectType } from '../../types';
import { MAJOR_ASPECT_PAIRS } from '../planets';
import { POINT_ASPECT_PAIRS } from '../points';
import { FiveWayAspectPortrait, normalizeSlug } from '../shared';

export function resolveBodyKey(rawName: string): string {
  const slug = normalizeSlug(rawName);
  if (slug.includes('north') && slug.includes('node')) return 'north-node';
  if (slug.includes('south') && slug.includes('node')) return 'south-node';
  if (slug.includes('fortune')) return 'fortune';
  if (slug.includes('lilith')) return 'lilith';
  if (slug.includes('chiron')) return 'chiron';
  if (slug === 'asc' || slug === 'ascendant') return 'ascendant';
  if (slug === 'mc' || slug === 'midheaven') return 'midheaven';
  return slug;
}

export function lookupPairPortrait(
  p1: string,
  p2: string,
  aspectType: AspectType
): string | null {
  const k1 = resolveBodyKey(p1);
  const k2 = resolveBodyKey(p2);
  const pairKey = [k1, k2].sort().join(':');
  const hit = MAJOR_ASPECT_PAIRS[pairKey] || POINT_ASPECT_PAIRS[pairKey];
  if (!hit) return null;

  const aspectKey = aspectType.toLowerCase() as keyof FiveWayAspectPortrait;
  return hit[aspectKey] || null;
}
