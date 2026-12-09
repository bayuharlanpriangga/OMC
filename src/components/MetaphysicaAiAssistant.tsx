import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  OriasAiChatBubble,
  type OriasAiChatMessage,
  type OriasAiSendPayload,
} from '@bayuharlanpriangga/orias-ui';
import type { BirthProfile } from '../types/birth-data';
import type { BaseChartResult } from '../types/systems';
import {
  sendByokAiMessage,
  verifyByokModel,
  type MetaphysicaAiContext,
} from '../services/ai-byok-service';
import type { AiWebActionHandlers } from '../services/ai-web-actions';

const AI_ASK_EVENT = 'metaphysica:ask-ai';

/**
 * Opens the floating Metaphysica AI bubble from anywhere in the app and optionally
 * submits a prompt immediately using the active page & chart context.
 */
export function askMetaphysicaAi(prompt?: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AI_ASK_EVENT, { detail: { prompt } }));
}

interface MetaphysicaAiAssistantProps {
  currentTab: 'home' | 'library' | 'result';
  profiles: BirthProfile[];
  activeProfile: BirthProfile | null;
  activeResult: BaseChartResult | null;
  actionHandlers: AiWebActionHandlers;
}

const INITIAL_MESSAGES: readonly OriasAiChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      'Halo! Saya Metaphysica AI (BYOK). Saya bisa membaca chart yang sedang Anda buka, menjawab artinya secara mendalam, hingga membantu mengisi profil lahir dan langsung meng-generate chart di aplikasi ini. Klik ikon kunci di kanan atas untuk menghubungkan API key pribadi Anda.',
    timestamp: 'Sekarang',
  },
];

function openAndSubmitInBubble(testId: string, prompt?: string): void {
  const trigger = document.querySelector<HTMLButtonElement>(
    `[data-testid="${testId}-trigger"]`
  );
  if (trigger && trigger.getAttribute('aria-expanded') !== 'true') {
    trigger.click();
  }

  if (!prompt?.trim()) return;

  // Wait briefly for the chat panel to mount if it was closed
  window.setTimeout(() => {
    const panel = document.querySelector(`[data-testid="${testId}-panel"]`);
    if (!panel) return;

    const textarea = panel.querySelector<HTMLTextAreaElement>('textarea');
    if (!textarea) return;

    const nativeSetter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      'value'
    )?.set;

    if (nativeSetter) {
      nativeSetter.call(textarea, prompt);
    } else {
      textarea.value = prompt;
    }
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.focus();

    window.setTimeout(() => {
      const sendBtn = panel.querySelector<HTMLButtonElement>(
        'button[aria-label="Kirim pesan"]'
      );
      if (sendBtn && !sendBtn.disabled) {
        sendBtn.click();
      }
    }, 40);
  }, 80);
}

export const MetaphysicaAiAssistant: React.FC<MetaphysicaAiAssistantProps> = ({
  currentTab,
  profiles,
  activeProfile,
  activeResult,
  actionHandlers,
}) => {
  const testId = 'metaphysica-ai-chat';

  const starterPrompts = useMemo<readonly string[]>(() => {
    if (currentTab === 'result' && activeResult) {
      return [
        `Apa arti dari hasil ${activeResult.systemName} saya saat ini?`,
        'Apa potensi terbesar dan tantangan utama dari chart yang sedang tampil ini?',
        'Tolong buatkan chart sistem lain untuk profil saya ini',
      ];
    }

    if (currentTab === 'library') {
      return [
        'Bandingkan Astrology, Human Design, dan BaZi secara ringkas',
        'Bantu saya generate Natal Chart sekarang',
        'Apa peran Strategy & Authority dalam Human Design?',
      ];
    }

    return [
      'Bantu saya buat profil lahir dan generate chart',
      'Sistem metafisika mana yang paling cocok untuk mulai eksplorasi diri?',
      'Buatkan Human Design atau BaZi untuk saya',
    ];
  }, [activeResult, currentTab]);

  const context = useMemo<MetaphysicaAiContext>(
    () => ({
      currentTab,
      profiles,
      activeProfile,
      activeResult,
    }),
    [currentTab, profiles, activeProfile, activeResult]
  );

  // Keep refs fresh so async sends always see the latest screen context & handlers
  const contextRef = useRef(context);
  contextRef.current = context;

  const handlersRef = useRef(actionHandlers);
  handlersRef.current = actionHandlers;

  useEffect(() => {
    const onAskEvent = (event: Event) => {
      const custom = event as CustomEvent<{ prompt?: string }>;
      openAndSubmitInBubble(testId, custom.detail?.prompt);
    };
    window.addEventListener(AI_ASK_EVENT, onAskEvent);
    return () => window.removeEventListener(AI_ASK_EVENT, onAskEvent);
  }, []);

  const handleSendMessage = useCallback(
    async (payload: OriasAiSendPayload): Promise<string> => {
      return sendByokAiMessage(payload, contextRef.current, handlersRef.current);
    },
    []
  );

  return (
    <OriasAiChatBubble
      assistantName="Metaphysica AI"
      floating
      position="bottom-right"
      floatingOffsetClassName="bottom-[136px] right-3.5 lg:bottom-[82px] lg:right-5 no-print"
      className="[&_[data-testid='metaphysica-ai-chat-panel']_>_div]:max-h-[calc(100dvh-14.5rem)] lg:[&_[data-testid='metaphysica-ai-chat-panel']_>_div]:max-h-[calc(100dvh-10.5rem)]"
      storageKey="metaphysica-byok-ai-vault"
      initialMessages={INITIAL_MESSAGES}
      starterPrompts={starterPrompts}
      onVerifyModel={verifyByokModel}
      onSendMessage={handleSendMessage}
      testId={testId}
    />
  );
};
