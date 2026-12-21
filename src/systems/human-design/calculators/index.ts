import { BirthProfile } from '../../../types/birth-data';
import { zonedCivilTimeToUtc } from '../../astrology/calculators/core/time';
import { HumanDesignCalculationResult } from '../types';
import { calculateBlueprint } from './blueprint';
import { calculateChannelsAndCenters } from './channel';
import {
  buildExtendedVariables,
  calculateCognitionVariables,
  godheadOfGate,
  idealSleepForType,
} from './cognition';
import {
  calculateGateActivationsAt,
  findDesignDate,
  longitudeOf,
  summarizeActiveGates,
} from './gate';

export {
  findDesignDate,
  longitudeOf,
  calculateGateActivationsAt,
  summarizeActiveGates,
  calculateChannelsAndCenters,
  calculateBlueprint,
  calculateCognitionVariables,
  buildExtendedVariables,
  godheadOfGate,
  idealSleepForType,
};

/**
 * Human Design — orkestrator utama.
 * Menggabungkan gate.ts -> channel.ts -> blueprint.ts -> cognition.ts.
 */
export function calculateHumanDesign(
  profile: BirthProfile,
  _settings: Record<string, any> = {}
): HumanDesignCalculationResult {
  const [year, month, day] = profile.birthDate.split('-').map(Number);
  const hasTime = !profile.isTimeUnknown && Boolean(profile.birthTime);
  const [hour, min] = hasTime ? (profile.birthTime as string).split(':').map(Number) : [12, 0];

  const birthUtc = profile.timezone
    ? zonedCivilTimeToUtc(year, month, day, hour || 0, min || 0, profile.timezone)
    : new Date(Date.UTC(year, month - 1, day, hour || 0, min || 0, 0));
  const designUtc = findDesignDate(birthUtc);

  // 1. Gates (Personality sadar & Design bawah sadar)
  const personalityGates = calculateGateActivationsAt(birthUtc, true);
  const designGates = calculateGateActivationsAt(designUtc, false);

  // 2. Channels, 9 Centers & Definition
  const channelAnalysis = calculateChannelsAndCenters(personalityGates, designGates);
  const activeGates = summarizeActiveGates(
    personalityGates,
    designGates,
    channelAnalysis.activeChannels
  );

  // 3. Core Blueprint (Type, Strategy, Authority, Profile, Incarnation Cross)
  const blueprint = calculateBlueprint(personalityGates, designGates, channelAnalysis);

  // 4. Cognition & PHS Variables
  const { variables, extendedVariables } = calculateCognitionVariables(
    personalityGates,
    designGates,
    blueprint.type
  );

  return {
    type: blueprint.type,
    profile: blueprint.profile,
    profileName: blueprint.profileName,
    authority: blueprint.authority,
    strategy: blueprint.strategy,
    notSelfTheme: blueprint.notSelfTheme,
    signature: blueprint.signature,
    definition: channelAnalysis.definition,
    incarnationCross: blueprint.incarnationCross,
    crossAngle: blueprint.crossAngle,
    crossGates: blueprint.crossGates,
    variables,
    extendedVariables,
    designDateUtc: designUtc.toISOString(),
    centers: channelAnalysis.centers,
    activeChannels: channelAnalysis.activeChannels,
    personalityGates,
    designGates,
    activeGates,
  };
}
