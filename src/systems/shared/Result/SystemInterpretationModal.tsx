import React from 'react';
import {
  ORIAS_METAPHYSICS_MODAL_SURFACE,
  OriasInterpretationAstrologyModal,
  OriasInterpretationBaziModal,
  OriasInterpretationHumanDesignModal,
  OriasInterpretationNumerologyModal,
  OriasInterpretationTzolkinModal,
  OriasInterpretationZiWeiModal,
  PlayfulSparkle,
  type OriasInterpretationItem,
  type OriasInterpretationModalProps,
} from '@bayuharlanpriangga/orias-ui';
import { SystemId } from '../../../types/systems';

const BAZI_DIVIDER_ELEMENTS = [
  { char: '木', bg: '#ECFDF5', border: '#A7E8D0', text: '#0F766E' },
  { char: '火', bg: '#FFF1F5', border: '#F6C2D2', text: '#BE185D' },
  { char: '土', bg: '#FFFBEB', border: '#F2D88B', text: '#A16207' },
  { char: '金', bg: '#F4F1FF', border: '#D7CBF8', text: '#5227CC' },
  { char: '水', bg: '#EFF8FF', border: '#B9E0FC', text: '#0369A1' },
] as const;

const ZIWEI_DIVIDER_SIHUA = [
  { char: '禄', bg: '#ECFDF5', border: '#A7E8D0', text: '#047857' },
  { char: '权', bg: '#FFFBEB', border: '#F6DC84', text: '#B45309' },
  { char: '科', bg: '#EFF6FF', border: '#B6DEFC', text: '#1D4ED8' },
  { char: '忌', bg: '#FFF1F5', border: '#FDA4AF', text: '#BE123C' },
] as const;

function renderSystemDividerEmblem(systemId: SystemId): React.ReactNode {
  const s = ORIAS_METAPHYSICS_MODAL_SURFACE;

  switch (systemId) {
    case 'astrology':
      return (
        <svg width="50" height="16" viewBox="0 0 50 16" fill="none" aria-hidden="true">
          <path
            d="M 9 3 A 5 5 0 1 0 13 12.5 A 3.8 3.8 0 1 1 9 3 Z"
            fill="#FFF2B3"
            stroke="#D99B00"
            strokeWidth="1"
          />
          <PlayfulSparkle cx={25} cy={8} r={5.8} fill="#FFD426" stroke="#D99B00" strokeWidth={0.8} />
          <circle cx="40" cy="8" r="3.8" fill="#E6F4FF" stroke={s.secondary} strokeWidth="1.15" />
        </svg>
      );

    case 'bazi':
      return (
        <div className="inline-flex items-center gap-1.5" aria-hidden="true">
          {BAZI_DIVIDER_ELEMENTS.map((el) => (
            <span
              key={el.char}
              translate="no"
              className="notranslate inline-flex h-5 w-5 items-center justify-center rounded-full border text-[9.5px] font-bold shadow-[0_1.5px_0_rgba(214,204,244,0.65)]"
              style={{ backgroundColor: el.bg, borderColor: el.border, color: el.text }}
            >
              {el.char}
            </span>
          ))}
        </div>
      );

    case 'human-design':
      return (
        <svg width="50" height="16" viewBox="0 0 50 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="3" fill="#E8E0FF" stroke={s.accentSoft} strokeWidth="1" />
          <rect
            x="20"
            y="3"
            width="10"
            height="10"
            rx="3.2"
            transform="rotate(45 25 8)"
            fill="#FFF3BF"
            stroke="#D99B00"
            strokeWidth="1.2"
          />
          <circle cx="42" cy="8" r="3" fill="#DDF1FF" stroke={s.secondary} strokeWidth="1" />
        </svg>
      );

    case 'numerology':
      return (
        <svg width="52" height="16" viewBox="0 0 52 16" fill="none" aria-hidden="true">
          <polygon
            points="9,3 14.5,12.5 3.5,12.5"
            fill="#E8F5FF"
            stroke={s.secondary}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <polygon
            points="26,2 32.5,8 26,14 19.5,8"
            fill="#FFF3BF"
            stroke="#D99B00"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <circle cx="43" cy="8" r="3.8" fill="#EFEAFF" stroke={s.accentSoft} strokeWidth="1.15" />
        </svg>
      );

    case 'tzolkin':
      return (
        <svg width="60" height="16" viewBox="0 0 60 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="3.2" fill="#EFEAFF" stroke={s.accentSoft} strokeWidth="1.1" />
          <rect
            x="17"
            y="4.8"
            width="26"
            height="6.4"
            rx="3.2"
            fill="#FFF3BF"
            stroke="#D99B00"
            strokeWidth="1.15"
          />
          <circle cx="52" cy="8" r="3.2" fill="#E6F4FF" stroke={s.secondary} strokeWidth="1.1" />
        </svg>
      );

    case 'zi-wei-dou-shu':
      return (
        <div className="inline-flex items-center gap-1.5" aria-hidden="true">
          {ZIWEI_DIVIDER_SIHUA.map((el) => (
            <span
              key={el.char}
              translate="no"
              className="notranslate inline-flex h-5 w-5 items-center justify-center rounded-full border text-[9.5px] font-bold shadow-[0_1.5px_0_rgba(214,204,244,0.65)]"
              style={{ backgroundColor: el.bg, borderColor: el.border, color: el.text }}
            >
              {el.char}
            </span>
          ))}
        </div>
      );
  }
}

function renderSystemBullet(systemId: SystemId, index: number): React.ReactNode {
  const s = ORIAS_METAPHYSICS_MODAL_SURFACE;

  switch (systemId) {
    case 'astrology':
      return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0" aria-hidden="true">
          <PlayfulSparkle
            cx={6}
            cy={6}
            r={5}
            fill={index % 2 === 0 ? '#FFD426' : '#7DC5FA'}
            stroke={index % 2 === 0 ? '#D99B00' : '#2563EB'}
            strokeWidth={0.8}
          />
        </svg>
      );

    case 'human-design':
      return (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2.5px] border"
          style={{
            backgroundColor: index % 2 === 0 ? '#E8E0FF' : '#DDF1FF',
            borderColor: index % 2 === 0 ? s.accentSoft : s.secondary,
          }}
        />
      );

    case 'numerology':
      return (
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-white font-mono text-[9px] font-extrabold tabular-nums"
          style={{ borderColor: s.chipBorder, color: s.accent }}
        >
          {index + 1}
        </span>
      );

    case 'tzolkin':
      return (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 shrink-0 rounded-[4px] border"
          style={{
            backgroundColor: index % 2 === 0 ? '#FFF3BF' : '#EFEAFF',
            borderColor: index % 2 === 0 ? '#D99B00' : s.accentSoft,
          }}
        />
      );

    case 'zi-wei-dou-shu':
      return (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border"
          style={{
            backgroundColor: index % 2 === 0 ? '#E8E0FF' : '#FFF7D6',
            borderColor: index % 2 === 0 ? s.accentSoft : '#D99B00',
          }}
        />
      );

    case 'bazi':
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border"
          style={{
            backgroundColor: index % 2 === 0 ? '#E8E0FF' : '#DDF1FF',
            borderColor: index % 2 === 0 ? s.accentSoft : s.secondary,
          }}
        />
      );
  }
}

const SystemModalDivider: React.FC<{ systemId: SystemId }> = ({ systemId }) => {
  const s = ORIAS_METAPHYSICS_MODAL_SURFACE;

  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <span
        className="h-[1.5px] flex-1 rounded-full"
        style={{ background: `linear-gradient(90deg, transparent, ${s.hairline})` }}
      />
      {renderSystemDividerEmblem(systemId)}
      <span
        className="h-[1.5px] flex-1 rounded-full"
        style={{ background: `linear-gradient(90deg, ${s.hairline}, transparent)` }}
      />
    </div>
  );
};

function unwrapSectionsWithDivider(
  systemId: SystemId,
  item: OriasInterpretationItem | null
): OriasInterpretationItem | null {
  if (!item || !item.sections || item.sections.length === 0) return item;

  const s = ORIAS_METAPHYSICS_MODAL_SURFACE;
  const sections = item.sections;

  const borderlessContent = (
    <div className="space-y-4">
      {sections.map((sec, idx) => (
        <div key={sec.label} className="space-y-2.5">
          {(idx > 0 || Boolean(item.summary)) && <SystemModalDivider systemId={systemId} />}

          <div className="px-1 pt-0.5 space-y-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5"
              style={{ backgroundColor: s.chipBg, borderColor: s.chipBorder }}
            >
              {renderSystemBullet(systemId, idx)}
              <span
                className="font-mono text-[10px] font-extrabold uppercase tracking-[0.11em]"
                style={{ color: s.accent }}
              >
                {sec.label}
              </span>
            </div>

            <div className="text-[13.5px] leading-relaxed text-[#383E52]">{sec.content}</div>
          </div>
        </div>
      ))}

      {item.content}
    </div>
  );

  return {
    ...item,
    sections: undefined,
    content: borderlessContent,
  };
}

interface SystemInterpretationModalProps extends OriasInterpretationModalProps {
  systemId: SystemId;
}

export const SystemInterpretationModal: React.FC<SystemInterpretationModalProps> = ({
  systemId,
  item,
  ...rest
}) => {
  const formattedItem = React.useMemo(
    () => unwrapSectionsWithDivider(systemId, item),
    [systemId, item]
  );

  switch (systemId) {
    case 'astrology':
      return <OriasInterpretationAstrologyModal {...rest} item={formattedItem} />;
    case 'human-design':
      return <OriasInterpretationHumanDesignModal {...rest} item={formattedItem} />;
    case 'bazi':
      return <OriasInterpretationBaziModal {...rest} item={formattedItem} />;
    case 'numerology':
      return <OriasInterpretationNumerologyModal {...rest} item={formattedItem} />;
    case 'tzolkin':
      return <OriasInterpretationTzolkinModal {...rest} item={formattedItem} />;
    case 'zi-wei-dou-shu':
      return <OriasInterpretationZiWeiModal {...rest} item={formattedItem} />;
  }
};
