import { PROFILE_NAMES } from '../data/constants';
import { lookupIncarnationCross } from '../data/crosses';
import {
  HDGateActivation,
  HumanDesignCalculationResult,
  HumanDesignType,
  InnerAuthority,
} from '../types';
import type { HDChannelAnalysis } from './channel';

export interface HDBlueprintResult {
  type: HumanDesignType;
  strategy: string;
  notSelfTheme: string;
  signature: string;
  authority: InnerAuthority;
  profile: string;
  profileName: string;
  crossAngle: HumanDesignCalculationResult['crossAngle'];
  crossGates: HumanDesignCalculationResult['crossGates'];
  incarnationCross: string;
}

/**
 * Menghitung Core Blueprint Human Design:
 * Type, Strategy, Signature, Not-Self Theme, Inner Authority, Profile, dan Incarnation Cross.
 */
export function calculateBlueprint(
  personalityGates: HDGateActivation[],
  designGates: HDGateActivation[],
  channelAnalysis: HDChannelAnalysis
): HDBlueprintResult {
  const { definedCenters, motorToThroat, reachableFrom } = channelAnalysis;

  // ---- Type, Strategy, Not-Self Theme & Signature ----
  let type: HumanDesignType;
  let strategy: string;
  let notSelfTheme: string;
  let signature: string;

  if (definedCenters.size === 0) {
    type = 'Reflector';
    strategy = 'Wait a Full Lunar Cycle (28.5 Days)';
    notSelfTheme = 'Disappointment';
    signature = 'Surprise';
  } else if (definedCenters.has('sacral')) {
    if (motorToThroat) {
      type = 'Manifesting Generator';
      strategy = 'Wait to Respond, then Inform before Acting';
      notSelfTheme = 'Frustration & Anger';
      signature = 'Satisfaction & Peace';
    } else {
      type = 'Generator';
      strategy = 'To Respond to Life';
      notSelfTheme = 'Frustration';
      signature = 'Satisfaction';
    }
  } else if (motorToThroat) {
    type = 'Manifestor';
    strategy = 'To Inform before Initiating Action';
    notSelfTheme = 'Anger';
    signature = 'Peace';
  } else {
    type = 'Projector';
    strategy = 'Wait for the Invitation';
    notSelfTheme = 'Bitterness';
    signature = 'Success';
  }

  // ---- Inner Authority (hierarki resmi Human Design) ----
  let authority: InnerAuthority;
  if (type === 'Reflector') authority = 'Lunar (28-day cycle)';
  else if (definedCenters.has('solar-plexus')) authority = 'Emotional (Solar Plexus)';
  else if (definedCenters.has('sacral')) authority = 'Sacral';
  else if (definedCenters.has('spleen')) authority = 'Splenic';
  else if (definedCenters.has('heart')) {
    authority = reachableFrom('heart').has('throat') ? 'Ego Manifested' : 'Ego Projected';
  } else if (definedCenters.has('g-center') && reachableFrom('g-center').has('throat')) {
    authority = 'Self-Projected';
  } else {
    authority = 'Mental (Sounding Board)';
  }

  // ---- Profile & Incarnation Cross ----
  const pSun = personalityGates[0];
  const pEarth = personalityGates[1];
  const dSun = designGates[0];
  const dEarth = designGates[1];

  const profile = `${pSun.line}/${dSun.line}`;
  const crossAngle: HumanDesignCalculationResult['crossAngle'] =
    profile === '4/1'
      ? 'Juxtaposition'
      : ['5/1', '5/2', '6/2', '6/3'].includes(profile)
        ? 'Left Angle'
        : 'Right Angle';

  const crossKey = crossAngle === 'Right Angle' ? 'R' : crossAngle === 'Left Angle' ? 'L' : 'J';
  const crossName =
    lookupIncarnationCross(crossKey, pSun.gate, dSun.gate)?.name ?? `${crossAngle} Cross`;

  return {
    type,
    strategy,
    notSelfTheme,
    signature,
    authority,
    profile,
    profileName: PROFILE_NAMES[profile] || 'Conscious Explorer',
    crossAngle,
    crossGates: {
      personalitySun: pSun.gate,
      personalityEarth: pEarth.gate,
      designSun: dSun.gate,
      designEarth: dEarth.gate,
    },
    incarnationCross: `${crossName} (${pSun.gate}/${pEarth.gate} | ${dSun.gate}/${dEarth.gate})`,
  };
}
