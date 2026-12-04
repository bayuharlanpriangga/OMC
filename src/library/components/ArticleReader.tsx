import React from 'react';
import { Box, Typography, Chip, Button } from '@mui/material';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { LibraryArticle } from '../../types/library';
import { SystemId } from '../../types/systems';

interface ArticleReaderProps {
  article: LibraryArticle;
  onBack?: () => void;
  onStartCalculationForSystem?: (systemId: SystemId) => void;
}

/**
 * Renders the full article body inline, taking the place of the article
 * grid. Includes a back button and optional section jump links for multi-section entries.
 */
export const ArticleReader = React.forwardRef<HTMLDivElement, ArticleReaderProps>(
  ({ article, onBack, onStartCalculationForSystem }, ref) => {
    const topicLabel = article.topic
      ? article.topic.charAt(0).toUpperCase() + article.topic.slice(1)
      : null;

    const badgeText = article.subGroup
      ? `${article.categoryName} · ${topicLabel} · ${article.subGroup}`
      : topicLabel
      ? `${article.categoryName} · ${topicLabel}`
      : article.categoryName;

    const scrollToSection = (idx: number) => {
      const el = document.getElementById(`article-sec-${article.id}-${idx}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
      <Box ref={ref}>
        {onBack && (
          <Button
            size="small"
            startIcon={<ArrowLeft size={15} />}
            onClick={onBack}
            sx={{
              mb: 2,
              px: 0,
              color: '#94A3B8',
              '&:hover': { color: '#E0C99A', backgroundColor: 'transparent' },
            }}
          >
            Back to {article.categoryName} Codex
          </Button>
        )}

        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Chip
            label={badgeText}
            size="small"
            sx={{
              mb: 1,
              backgroundColor: 'rgba(224, 201, 154, 0.1)',
              color: '#E0C99A',
              border: '1px solid rgba(224, 201, 154, 0.2)',
            }}
          />
          <Typography variant="h5" component="div" sx={{ fontFamily: '"Cinzel", serif', color: '#EDF1F7', fontWeight: 700 }}>
            {article.title}
          </Typography>
          <Typography variant="subtitle2" sx={{ color: '#94A3B8', mt: 0.5 }}>
            {article.subtitle} · {article.readTime} ({article.level})
          </Typography>
        </Box>

        {/* Quick Section Anchor Jump Bar */}
        {article.sections.length >= 2 && (
          <Box
            sx={{
              mb: 3,
              p: 1.5,
              borderRadius: 2,
              backgroundColor: '#080808',
              border: '1px solid #1A1A1A',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Typography variant="caption" sx={{ color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', mr: 0.5 }}>
              Sections:
            </Typography>
            {article.sections.map((sec, idx) => (
              <Button
                key={idx}
                size="small"
                onClick={() => scrollToSection(idx)}
                sx={{
                  py: 0.25,
                  px: 1,
                  minWidth: 0,
                  fontSize: '0.75rem',
                  color: '#CBD5E1',
                  backgroundColor: '#121212',
                  border: '1px solid #1F1F1F',
                  textTransform: 'none',
                  '&:hover': { borderColor: '#E0C99A', color: '#E0C99A' },
                }}
              >
                {sec.heading}
              </Button>
            ))}
          </Box>
        )}

        {/* Body */}
        <Box>
          <Typography
            variant="body1"
            sx={{
              color: '#D4DCED',
              fontStyle: 'italic',
              mb: 3,
              p: 2,
              borderRadius: 2,
              backgroundColor: '#0A0A0A',
              borderLeft: '3px solid #E0C99A',
            }}
          >
            {article.summary}
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {article.sections.map((sec, idx) => (
              <Box key={idx} id={`article-sec-${article.id}-${idx}`} sx={{ scrollMarginTop: 24 }}>
                <Typography variant="h6" sx={{ fontFamily: '"Cinzel", serif', color: '#EDF1F7', mb: 1 }}>
                  {sec.heading}
                </Typography>
                <Typography variant="body1" sx={{ color: '#94A3B8', lineHeight: 1.7, mb: sec.keyPoints ? 1.5 : 0 }}>
                  {sec.body}
                </Typography>
                {sec.keyPoints && (
                  <Box sx={{ p: 2, borderRadius: 2, backgroundColor: '#0A0A0A', border: '1px solid #1C1C1C', mt: 1 }}>
                    <Typography variant="caption" sx={{ color: '#E0C99A', textTransform: 'uppercase', fontWeight: 600, display: 'block', mb: 1 }}>
                      Core Principles
                    </Typography>
                    {sec.keyPoints.map((kp, kpIdx) => (
                      <Box key={kpIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 0.5 }}>
                        <CheckCircle2 size={14} className="text-amber-400 mt-1 flex-shrink-0" />
                        <Typography variant="body2" sx={{ color: '#D4DCED' }}>
                          {kp}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Box>

        {/* Footer */}
        {onStartCalculationForSystem && article.category !== 'fundamentals' && (
          <Box
            sx={{
              mt: 4,
              pt: 3,
              borderTop: '1px solid #1A1A1A',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 1.5,
            }}
          >
            {onBack ? (
              <Button size="small" startIcon={<ArrowLeft size={14} />} onClick={onBack} sx={{ color: '#94A3B8' }}>
                All {article.categoryName} Entries
              </Button>
            ) : (
              <Box />
            )}
            <Button
              variant="contained"
              color="primary"
              onClick={() => onStartCalculationForSystem(article.category as SystemId)}
              endIcon={<ArrowRight size={16} />}
            >
              Calculate {article.categoryName} Chart
            </Button>
          </Box>
        )}
      </Box>
    );
  }
);

ArticleReader.displayName = 'ArticleReader';
