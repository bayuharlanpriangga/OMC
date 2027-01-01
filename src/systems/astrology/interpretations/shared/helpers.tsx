import React from 'react';
import {
  OriasAstrologyIcon,
  type OriasAstrologyIconId,
  type OriasAstrologySignId,
} from '@bayuharlanpriangga/orias-ui';
import {
  AstrologicalElement,
  AstrologyCalculationResult,
  ChartAspect,
  PlanetPosition,
  ZodiacSign,
} from '../../types';

export const ELEMENT_LABEL_ID: Record<AstrologicalElement, string> = {
  Fire: 'Api (Fire)',
  Earth: 'Tanah (Earth)',
  Air: 'Udara (Air)',
  Water: 'Air (Water)',
};

export function normalizeSlug(raw: string): string {
  return raw.toLowerCase().trim().replace(/[\s_]+/g, '-');
}

export function formatDegreeMinute(degree: number, minute: number): string {
  return `${degree}° ${String(minute).padStart(2, '0')}′`;
}

export function renderAstrologyModalIcon(id: OriasAstrologyIconId): React.ReactNode {
  return <OriasAstrologyIcon id={id} size={46} active showSpark />;
}

export function toSignIconId(sign: ZodiacSign): OriasAstrologySignId {
  return sign.toLowerCase() as OriasAstrologySignId;
}

export function findTightestAspectsForBody(
  bodyName: string,
  aspects: readonly ChartAspect[],
  limit = 2
): ChartAspect[] {
  const target = bodyName.toLowerCase();
  return aspects
    .filter((a) => a.planet1.toLowerCase() === target || a.planet2.toLowerCase() === target)
    .slice()
    .sort((a, b) => a.orb - b.orb)
    .slice(0, limit);
}

export function formatAspectBrief(aspect: ChartAspect, focusBodyName: string): string {
  const other =
    aspect.planet1.toLowerCase() === focusBodyName.toLowerCase()
      ? aspect.planet2
      : aspect.planet1;
  return `${aspect.aspectType} ${other} (orb ${aspect.orb}°)`;
}

export function findPlanetByName(
  name: string,
  calc: AstrologyCalculationResult
): PlanetPosition | undefined {
  const target = name.toLowerCase();
  return calc.planets.find(
    (p) => p.name.toLowerCase() === target || p.id.toLowerCase() === target
  );
}
