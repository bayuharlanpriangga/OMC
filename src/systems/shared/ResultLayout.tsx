import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { BookOpen } from 'lucide-react';
import { BaseChartResult, SystemId } from '../../types/systems';
import { ResultHeaderBanner } from './ResultHeaderBanner';

export interface SystemResultPageProps<T = any> {
  result: BaseChartResult<T>;
  onBackToHome: () => void;
  onReconfigure: () => void;
  onCalculateOtherSystem: () => void;
  onNavigateToLibrary: () => void;
}

interface ResultLayoutProps extends Omit<SystemResultPageProps, 'result'> {
  systemId: SystemId;
  result: BaseChartResult;
  backdropSrc: string;
  watermark?: React.ReactNode;
  libraryTitle: string;
  libraryDescription: string;
  libraryButtonLabel: string;
  children: React.ReactNode;
}

export const ResultLayout: React.FC<ResultLayoutProps> = ({
  systemId,
  result,
  backdropSrc,
  watermark,
  libraryTitle,
  libraryDescription,
  libraryButtonLabel,
  onBackToHome,
  onReconfigure,
  onCalculateOtherSystem,
  onNavigateToLibrary,
  children,
}) => {
  return (
    <Box className={`system-result-page system-bg-${systemId}`} sx={{ py: 4, position: 'relative' }}>
      <Box className="system-backdrop-slot">
        <Box
          component="img"
          src={backdropSrc}
          alt=""
          onError={(e: any) => {
            e.currentTarget.style.display = 'none';
          }}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.15,
            display: 'block',
          }}
        />
        {watermark}
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <ResultHeaderBanner
          result={result}
          onBackToHome={onBackToHome}
          onReconfigure={onReconfigure}
          onCalculateOtherSystem={onCalculateOtherSystem}
        />

        {children}

        <Box
          sx={{
            mt: 6,
            pt: 3,
            borderTop: '1px solid #1E283D',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontFamily: '"Cinzel", serif', fontWeight: 600, color: '#EDF1F7' }}>
              {libraryTitle}
            </Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8' }}>
              {libraryDescription}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={onNavigateToLibrary}
            startIcon={<BookOpen size={16} />}
            sx={{
              borderColor: '#E0C99A',
              color: '#E0C99A',
              whiteSpace: 'nowrap',
              '&:hover': { backgroundColor: 'rgba(224, 201, 154, 0.08)' },
            }}
          >
            {libraryButtonLabel}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
