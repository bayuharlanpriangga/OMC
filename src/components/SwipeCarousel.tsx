import React, { useCallback, useEffect, useRef, useState } from 'react';

interface SwipeCarouselProps {
  itemsCount: number;
  renderItem: (index: number) => React.ReactNode;
  /** How many items are visible per page at each breakpoint. */
  itemsPerView?: { xs: number; md: number };
  gap?: number;
  /** Max dot indicators shown before collapsing into a "+N" overflow badge. */
  maxDots?: number;
}

export const SwipeCarousel: React.FC<SwipeCarouselProps> = ({
  itemsCount,
  renderItem,
  itemsPerView = { xs: 1, md: 2 },
  gap = 16,
  maxDots = 4,
}) => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const perView = Math.max(1, isDesktop ? itemsPerView.md : itemsPerView.xs);
  const totalPages = Math.max(1, Math.ceil(itemsCount / perView));

  const containerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const isProgrammaticScroll = useRef(false);

  const scrollToPage = useCallback(
    (index: number) => {
      const el = containerRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(totalPages - 1, index));
      isProgrammaticScroll.current = true;
      el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
      setPage(clamped);
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 450);
    },
    [totalPages]
  );

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el || isProgrammaticScroll.current) return;
    const width = el.clientWidth || 1;
    const newPage = Math.max(0, Math.min(totalPages - 1, Math.round(el.scrollLeft / width)));
    setPage((prev) => (prev === newPage ? prev : newPage));
  }, [totalPages]);

  useEffect(() => {
    setPage(0);
    const el = containerRef.current;
    if (el) el.scrollTo({ left: 0 });
  }, [itemsCount, perView]);

  let windowStart = 0;
  let windowEnd = totalPages - 1;
  let leftOverflow = 0;
  let rightOverflow = 0;

  if (totalPages > maxDots) {
    const hasLeft = page > 0;
    const hasRight = page < totalPages - 1;
    let slots = maxDots - (hasLeft ? 1 : 0) - (hasRight ? 1 : 0);
    slots = Math.max(slots, 1);
    windowStart = Math.max(0, page - Math.floor((slots - 1) / 2));
    windowEnd = windowStart + slots - 1;
    if (windowEnd > totalPages - 1) {
      windowEnd = totalPages - 1;
      windowStart = Math.max(0, windowEnd - slots + 1);
    }
    leftOverflow = windowStart;
    rightOverflow = totalPages - 1 - windowEnd;
  }

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex w-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1"
        style={{ gap: `${gap}px` }}
      >
        {Array.from({ length: itemsCount }).map((_, i) => (
          <div
            key={i}
            className="min-w-0 snap-start snap-always"
            style={{
              flex: `0 0 calc(${100 / perView}% - ${(gap * (perView - 1)) / perView}px)`,
            }}
          >
            {renderItem(i)}
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          {leftOverflow > 0 && (
            <button
              type="button"
              onClick={() => scrollToPage(windowStart - 1)}
              className="cursor-pointer text-[11px] font-semibold text-[#545A6E] hover:text-[#5227CC] px-1 min-w-[20px] text-center select-none"
            >
              +{leftOverflow}
            </button>
          )}
          {Array.from({ length: windowEnd - windowStart + 1 }).map((_, i) => {
            const pageIndex = windowStart + i;
            const active = pageIndex === page;
            return (
              <button
                type="button"
                key={pageIndex}
                aria-label={`Halaman ${pageIndex + 1}`}
                onClick={() => scrollToPage(pageIndex)}
                className={`h-2 rounded-full cursor-pointer transition-all duration-200 ${
                  active
                    ? 'w-5 bg-gradient-to-r from-[#5227CC] via-[#49A6F2] to-[#FFD426] shadow-sm'
                    : 'w-2 bg-[#D4DBE6] hover:bg-[#93D2FF]'
                }`}
              />
            );
          })}
          {rightOverflow > 0 && (
            <button
              type="button"
              onClick={() => scrollToPage(windowEnd + 1)}
              className="cursor-pointer text-[11px] font-semibold text-[#545A6E] hover:text-[#5227CC] px-1 min-w-[20px] text-center select-none"
            >
              +{rightOverflow}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
