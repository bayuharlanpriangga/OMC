import { BaZiInteractionEntry } from '../../../types';
import { InteractionReading, normalizePairKey } from '../types';
import {
  PUNISHMENT_READINGS,
  SIX_CLASH_READINGS,
  SIX_DESTRUCTION_READINGS,
  SIX_HARMONY_READINGS,
  SIX_HARM_READINGS,
  THREE_HARMONY_READINGS,
  THREE_MEETING_READINGS,
} from './data';

export function lookupBranchInteractionReading(
  interaction: BaZiInteractionEntry
): InteractionReading {
  const key = normalizePairKey(interaction.pairLabel);

  if (interaction.type === 'Six Harmony' && SIX_HARMONY_READINGS[key]) {
    return SIX_HARMONY_READINGS[key];
  }
  if (interaction.type === 'Six Clash' && SIX_CLASH_READINGS[key]) {
    return SIX_CLASH_READINGS[key];
  }
  if (interaction.type === 'Six Harm' && SIX_HARM_READINGS[key]) {
    return SIX_HARM_READINGS[key];
  }
  if (interaction.type === 'Six Destruction' && SIX_DESTRUCTION_READINGS[key]) {
    return SIX_DESTRUCTION_READINGS[key];
  }

  if (interaction.type === 'Three Harmony' || interaction.type === 'Half Three Harmony') {
    const hit = interaction.resultElement
      ? THREE_HARMONY_READINGS[interaction.resultElement]
      : undefined;
    if (hit) return hit;
  }
  if (interaction.type === 'Three Meeting') {
    const hit = interaction.resultElement
      ? THREE_MEETING_READINGS[interaction.resultElement]
      : undefined;
    if (hit) return hit;
  }

  if (interaction.type === 'Uncivilized Punishment') {
    return PUNISHMENT_READINGS.uncivilized;
  }
  if (interaction.type === 'Self-Punishment') {
    const first = interaction.pairLabel?.split(/[–\-]/)[0]?.trim().toLowerCase();
    const hit = first ? PUNISHMENT_READINGS[`self-${first}`] : undefined;
    if (hit) return hit;
  }
  if (interaction.type.startsWith('Ungrateful Punishment')) {
    return PUNISHMENT_READINGS.ungrateful;
  }
  if (interaction.type.startsWith('Bullying Punishment')) {
    return PUNISHMENT_READINGS.bullying;
  }

  return {
    summary: interaction.summary,
    portrait: `Interaksi Cabang Bumi (${interaction.pairLabel || interaction.symbols.join('·')}) bekerja di lapisan fondasi chart-mu, memengaruhi dinamika batin, rumah tangga, karier, dan ritme perubahan hidupmu.`,
    strength: 'Menggerakkan potensi tersembunyi pada cabang-cabang yang terlibat agar tidak stagnan.',
    caution: 'Perlu kesadaran menjaga keseimbangan emosi dan komunikasi di area pilar yang bersentuhan.',
    advice: 'Arahkan dinamika ini ke target konkret agar energinya bekerja membangun, bukan menguras.',
  };
}
