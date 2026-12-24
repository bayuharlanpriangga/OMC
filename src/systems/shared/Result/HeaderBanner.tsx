import React from 'react';
import {
  OriasButton,
  OriasInterpretationButton,
} from '@bayuharlanpriangga/orias-ui';
import { BaseChartResult } from '../../../types/systems';
import { askOriasAi } from '../../../components/OriasAI/OriasAI';

export interface BannerProfileMeta {
  name: string;
  birthDate: string;
  birthTime: string;
  location: string;
}

export function extractBannerProfile(result: BaseChartResult): BannerProfileMeta {
  const profile = result.profiles[0];
  if (!profile) {
    return {
      name: 'Profil',
      birthDate: '—',
      birthTime: '—',
      location: '—',
    };
  }

  const locationParts = [profile.birthPlace, profile.country].filter(Boolean);

  return {
    name: profile.name,
    birthDate: profile.birthDate || '—',
    birthTime:
      profile.isTimeUnknown || !profile.birthTime
        ? 'Jam tidak diketahui'
        : profile.birthTime,
    location: locationParts.length > 0 ? locationParts.join(', ') : '—',
  };
}

interface ResultBannerActionsProps {
  result: BaseChartResult;
}

export const ResultBannerActions: React.FC<ResultBannerActionsProps> = ({ result }) => {
  const handleAskAi = () => {
    askOriasAi(
      `Apa arti dari hasil chart ${result.systemName}${
        result.chartTypeName ? ` (${result.chartTypeName})` : ''
      } saya yang sedang tampil ini? Jelaskan poin-poin utamanya secara mudah dipahami.`
    );
  };

  return (
    <div className="no-print flex items-center gap-2">
      <OriasInterpretationButton
        size={42}
        ariaLabel="Aktifkan mode inspeksi interpretasi"
      />
      <OriasButton
        variant="primary"
        size="sm"
        iconId="spark-prism"
        onClick={handleAskAi}
        className="shrink-0 whitespace-nowrap"
      >
        Tanya AI
      </OriasButton>
    </div>
  );
};
