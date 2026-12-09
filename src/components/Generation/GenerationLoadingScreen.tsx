import React, { useEffect, useState } from 'react';
import {
  OriasPageStage,
  OriasSpinner,
  OriasProgress,
  OriasBadge,
} from '@bayuharlanpriangga/orias-ui';
import { Sparkles } from 'lucide-react';
import { BirthProfile } from '../../types/birth-data';

interface GenerationLoadingScreenProps {
  systemName: string;
  chartTypeName?: string;
  profile?: BirthProfile;
}

const PHASES = [
  'Mengakses efemeris astronomis dan siklus temporal...',
  'Menghitung geometri koordinat dan sumbu bujur...',
  'Menerjemahkan polaritas dan konfigurasi aspek...',
  'Menyusun peta energi dan sintesis arketipe...',
  'Menyiapkan halaman hasil visualisasi...',
];

export const GenerationLoadingScreen: React.FC<GenerationLoadingScreenProps> = ({
  systemName,
  chartTypeName,
  profile,
}) => {
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % PHASES.length);
    }, 450);
    return () => clearInterval(interval);
  }, []);

  return (
    <OriasPageStage pageKey="generation-loading" className="min-h-[82vh] flex items-center justify-center px-4 py-16">
      <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        {/* Iconic Orias Cardless Astral Prism Orbit Spinner */}
        <div className="mb-7">
          <OriasSpinner size="lg" />
        </div>

        <h2
          className="font-display text-2xl font-bold tracking-tight text-[#1A1429] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Menghitung Matriks {systemName}
        </h2>

        {chartTypeName && (
          <div className="mt-3">
            <OriasBadge tone="prism" size="md" sparkle>
              <Sparkles size={13} className="mr-1 inline" />
              {chartTypeName}
            </OriasBadge>
          </div>
        )}

        {profile && (
          <p className="mt-4 text-sm text-[#545A6E]">
            Untuk: <strong className="font-semibold text-[#1A1429]">{profile.name}</strong> (
            {profile.relationship}) · {profile.birthPlace}, {profile.country}
          </p>
        )}

        <div className="mt-7 w-full max-w-xs">
          <OriasProgress
            indeterminate
            tone="prism"
            size="sm"
            statusText={PHASES[phaseIndex]}
          />
        </div>
      </div>
    </OriasPageStage>
  );
};
