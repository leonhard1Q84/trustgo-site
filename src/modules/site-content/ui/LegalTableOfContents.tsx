'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, List, X } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/shared/ui/dialog';
import { cn } from '@/shared/ui/utils';
import type { LegalSection } from '../domain/legal-types';

type ContentsItem = Pick<LegalSection, 'id' | 'heading'>;

interface ContentsProps {
  items: ContentsItem[];
  label: string;
  closeLabel: string;
}

function useCurrentSection(items: ContentsItem[]) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items
      .map(({ id }) => document.getElementById(id))
      .filter((node) => node !== null);
    if (!headings.length) return;

    let frame = 0;
    function update() {
      frame = 0;
      // Use the same offset as native fragment navigation, including the sticky mobile bar.
      const offset = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 1;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > offset) break;
        current = heading;
      }

      // Short final sections may never reach the offset, especially on tall screens.
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      ) {
        const target = headings.find((heading) => '#' + heading.id === window.location.hash);
        current =
          target && target.getBoundingClientRect().top >= offset - 2
            ? target
            : headings[headings.length - 1];
      }
      setActiveId(current.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [items]);

  return activeId;
}

export function LegalTableOfContents({ items, label, closeLabel }: ContentsProps) {
  const activeId = useCurrentSection(items);
  const desktopList = useRef<HTMLElement>(null);
  const destination = useRef<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const list = desktopList.current;
    const link = list?.querySelector('[aria-current="location"]');
    if (!list || !link) return;
    // Scroll only the directory, never the article.
    const observer = new ResizeObserver(() => {
      if (!list.clientHeight) return;
      const bounds = list.getBoundingClientRect();
      const row = link.getBoundingClientRect();
      if (row.top < bounds.top) list.scrollTop += row.top - bounds.top;
      else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId]);

  function links(inSheet: boolean) {
    return (
      <ol className="space-y-2 border-l border-border">
        {items.map(({ id, heading }) => {
          const number = heading.match(/^\d+\.\s+/)?.[0];
          return (
            <li key={id}>
              <a
                href={'#' + id}
                aria-current={activeId === id ? 'location' : undefined}
                onClick={
                  inSheet
                    ? (event) => {
                        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
                          return;
                        destination.current = id;
                        setOpen(false);
                      }
                    : undefined
                }
                className={cn(
                  '-ml-px flex min-h-11 items-start gap-2 rounded-r-control border-l-2 px-3 py-2.5 text-body wrap-anywhere transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                  activeId === id
                    ? 'border-foreground bg-muted font-semibold text-foreground'
                    : 'border-transparent text-foreground-secondary hover:bg-muted hover:text-foreground hover:underline hover:underline-offset-4'
                )}
              >
                {number && <span className="w-6 shrink-0 text-right tabular-nums">{number}</span>}
                <span>{heading.slice(number?.length ?? 0)}</span>
              </a>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <aside className="sticky top-14 z-20 border-y border-border bg-background lg:top-24 lg:flex lg:max-h-[calc(100dvh-7.5rem)] lg:flex-col lg:self-start lg:border-0">
      <div className="hidden items-center gap-2 pb-4 text-title font-semibold lg:flex">
        <List aria-hidden="true" className="size-5" />
        {label}
      </div>
      <nav ref={desktopList} aria-label={label} className="hidden overflow-y-auto lg:block">
        {links(false)}
      </nav>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 px-0 text-foreground lg:hidden"
          >
            <List aria-hidden="true" className="size-5 shrink-0" />
            <span>{label}</span>
            <span className="ml-1 flex-1 truncate border-l border-border pl-3 text-left font-normal text-foreground-secondary">
              {items.find(({ id }) => id === activeId)?.heading}
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
          </Button>
        </DialogTrigger>
        <DialogContent
          sheetBreakpoint="md"
          hideCloseButton
          aria-describedby={undefined}
          className="max-h-[90dvh] pr-[max(1rem,env(safe-area-inset-right))] pb-[calc(1rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))]"
          onOpenAutoFocus={(event) => {
            const link = (event.target as HTMLElement).querySelector<HTMLElement>(
              '[aria-current="location"]'
            );
            if (link) {
              event.preventDefault();
              link.focus();
            }
          }}
          onCloseAutoFocus={(event) => {
            if (!destination.current) return;
            event.preventDefault();
            document.getElementById(destination.current)?.focus({ preventScroll: true });
            destination.current = null;
          }}
        >
          <div className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-border-strong md:hidden" />
          <div className="flex min-h-14 shrink-0 items-center justify-between border-b border-border">
            <DialogTitle>{label}</DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon" aria-label={closeLabel}>
                <X aria-hidden="true" className="size-5" />
              </Button>
            </DialogClose>
          </div>
          <nav aria-label={label} className="overflow-y-auto overscroll-contain pt-3">
            {links(true)}
          </nav>
        </DialogContent>
      </Dialog>
    </aside>
  );
}
