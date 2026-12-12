import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  OriasAiChatBubble,
  OriasTooltip,
  type OriasAiChatMessage,
  type OriasAiSendPayload,
} from '@bayuharlanpriangga/orias-ui';
import { BookOpen } from 'lucide-react';
import type { BirthProfile } from '../types/birth-data';
import type { BaseChartResult } from '../types/systems';
import {
  sendByokAiMessage,
  verifyByokModel,
  type MetaphysicaAiContext,
} from '../services/ai-byok-service';
import type { AiWebActionHandlers } from '../services/ai-web-actions';
import { OriasAiGuideBook } from './OriasAiGuideBook';

const AI_ASK_EVENT = 'orias-ai:ask';

/**
 * Opens the floating Orias AI bubble from anywhere in the app and optionally
 * submits a prompt immediately using the active page & chart context.
 */
export function askOriasAi(prompt?: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(AI_ASK_EVENT, { detail: { prompt } }));
}

interface OriasAIProps {
  currentTab: 'home' | 'library' | 'result';
  profiles: BirthProfile[];
  activeProfile: BirthProfile | null;
  activeResult: BaseChartResult | null;
  actionHandlers: AiWebActionHandlers;
}

const EMPTY_INITIAL_MESSAGES: readonly OriasAiChatMessage[] = [];
const EMPTY_STARTER_PROMPTS: readonly string[] = [];

function openAndSubmitInBubble(testId: string, prompt?: string): void {
  const trigger = document.querySelector<HTMLButtonElement>(
    `[data-testid="${testId}-trigger"]`
  );
  if (trigger && trigger.getAttribute('aria-expanded') !== 'true') {
    trigger.click();
  }

  if (!prompt?.trim()) return;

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

export const OriasAI: React.FC<OriasAIProps> = ({
  currentTab,
  profiles,
  activeProfile,
  activeResult,
  actionHandlers,
}) => {
  const testId = 'orias-ai-chat';
  const [guideOpen, setGuideOpen] = useState(false);
  const [headerSlotEl, setHeaderSlotEl] = useState<HTMLSpanElement | null>(null);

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

  // Mount a clean portal slot inside the Orias AI header directly beside the Key icon button
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const syncSlot = () => {
      const vaultBtn = document.querySelector<HTMLElement>(`[data-testid="${testId}-open-vault"]`);
      if (!vaultBtn) {
        setHeaderSlotEl((prev) => (prev ? null : prev));
        return;
      }

      // The vault button is wrapped by OriasTooltip's trigger container; its parent is the header right-actions flex row
      const actionsRow = vaultBtn.closest('.flex.items-center.gap-1\\.5') as HTMLElement | null;
      if (!actionsRow) return;

      let slot = actionsRow.querySelector<HTMLSpanElement>('[data-orias-guidebook-slot]');
      if (!slot) {
        slot = document.createElement('span');
        slot.setAttribute('data-orias-guidebook-slot', 'true');
        slot.className = 'inline-flex items-center';
        actionsRow.prepend(slot);
      }

      setHeaderSlotEl((prev) => (prev === slot ? prev : slot));
    };

    syncSlot();

    const observer = new MutationObserver(syncSlot);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      const existing = document.querySelector('[data-orias-guidebook-slot]');
      existing?.remove();
    };
  }, [testId]);

  const handleSendMessage = useCallback(
    async (payload: OriasAiSendPayload): Promise<string> => {
      return sendByokAiMessage(payload, contextRef.current, handlersRef.current);
    },
    []
  );

  return (
    <>
      <OriasAiChatBubble
        assistantName="Orias AI"
        floating
        position="bottom-right"
        floatingOffsetClassName="bottom-[136px] right-3.5 lg:bottom-[82px] lg:right-5 no-print"
        className="[&_[data-testid='orias-ai-chat-panel']_>_div]:max-h-[calc(100dvh-14.5rem)] lg:[&_[data-testid='orias-ai-chat-panel']_>_div]:max-h-[calc(100dvh-10.5rem)]"
        storageKey="metaphysica-byok-ai-vault"
        initialMessages={EMPTY_INITIAL_MESSAGES}
        starterPrompts={EMPTY_STARTER_PROMPTS}
        onVerifyModel={verifyByokModel}
        onSendMessage={handleSendMessage}
        testId={testId}
      />

      {headerSlotEl &&
        createPortal(
          <OriasTooltip placement="bottom" content="Buku Panduan">
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              aria-label="Buka Buku Panduan Orias AI"
              data-testid={`${testId}-open-guidebook`}
              className="relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#93D2FF]/45 bg-white/14 text-white transition-all hover:bg-[#93D2FF]/25"
            >
              <BookOpen className="h-[15px] w-[15px]" strokeWidth={2.2} />
            </button>
          </OriasTooltip>,
          headerSlotEl
        )}

      <OriasAiGuideBook open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
};
