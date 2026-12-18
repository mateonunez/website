'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import Image from 'next/image';
import { type PointerEvent, useRef, useState } from 'react';
import type personal from '@/lib/config/personal';
import styles from './bookshelf.module.css';

type Book = (typeof personal.bookshelf)[number];

function Cover({ book }: { book: Book }) {
  return (
    <span aria-hidden="true" className={styles.volume} data-spine={book.spine}>
      <span className={styles.jacket}>
        <span className={styles.byline}>{book.author}</span>
        <span className={styles.title} lang={book.lang}>
          {book.label}
        </span>
        <Image src={`/images/books/${book.spine}.svg`} alt="" width={400} height={400} unoptimized />
      </span>
    </span>
  );
}

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  stage.style.setProperty('--yaw', `${(x - 0.5) * 22}deg`);
  stage.style.setProperty('--pitch', `${(0.5 - y) * 16}deg`);
  stage.style.setProperty('--shine', `${x * 130 - 15}%`);
}

export function Bookshelf({ books }: { books: Book[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const touchStart = useRef(0);
  const book = books[index];

  function inspect(button: HTMLButtonElement, position: number) {
    trigger.current = button;
    setIndex(position);
    setOpen(true);
  }

  function browse(step: number) {
    setIndex((current) => (current + step + books.length) % books.length);
  }

  return (
    <section id="bookshelf" className="folio-section grid gap-8 md:grid-cols-[2fr_3fr]">
      <div>
        <h2 className="folio-title">On my bookshelf</h2>
        <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
          There’s a whole stack of Borges under my copy of{' '}
          <cite lang="it" className="not-italic">
            Lo straniero
          </cite>
          . I tried to pick just one.
        </p>
        <button
          type="button"
          className={styles.preview}
          aria-haspopup="dialog"
          aria-label={`View covers, starting with ${book.label}`}
          onClick={(event) => inspect(event.currentTarget, index)}
        >
          <Cover key={book.spine} book={book} />
          <span className="folio-link inline-flex items-center gap-2 text-sm">
            <Expand size={15} aria-hidden /> View covers
          </span>
        </button>
      </div>
      <ul className={styles.stack}>
        {books.map((item, position) => (
          <li key={item.spine} data-spine={item.spine} style={{ zIndex: books.length - position }}>
            <button
              type="button"
              id={`book-${item.spine}`}
              className={styles.spine}
              aria-haspopup="dialog"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setIndex(position);
              }}
              onFocus={() => setIndex(position)}
              onClick={(event) => inspect(event.currentTarget, position)}
            >
              <span className={styles.board} aria-hidden />
              <span className={styles.pages} aria-hidden />
              <span className={styles.binding}>
                <span className={styles.stamp} aria-hidden />
                <cite lang={item.lang}>{item.label}</cite>
                <span className={styles.author}>{item.author}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.backdrop} />
          <Dialog.Content
            className={styles.gallery}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus({ preventScroll: true });
            }}
            onKeyDown={(event) => {
              if (event.metaKey || event.ctrlKey || event.altKey) return;
              if (event.key === 'ArrowRight') browse(1);
              if (event.key === 'ArrowLeft') browse(-1);
            }}
          >
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              <Dialog.Title>
                <span lang={book.lang}>{book.label}</span> by {book.author}
              </Dialog.Title>
              <Dialog.Description>{book.art}</Dialog.Description>
            </div>
            <Dialog.Close className={styles.close} aria-label="Close cover">
              <X size={21} />
            </Dialog.Close>
            <div
              className={styles.stage}
              onPointerDown={(event) => {
                touchStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                const distance = event.clientX - touchStart.current;
                if (event.pointerType === 'touch' && Math.abs(distance) > 48) browse(distance < 0 ? 1 : -1);
              }}
              onPointerMove={tilt}
              onPointerLeave={(event) => event.currentTarget.removeAttribute('style')}
            >
              <Cover key={book.spine} book={book} />
            </div>
            <div className={styles.controls}>
              <button type="button" aria-label="Previous book" onClick={() => browse(-1)}>
                <ArrowLeft size={20} />
              </button>
              <span>
                {index + 1} / {books.length}
              </span>
              <button type="button" aria-label="Next book" onClick={() => browse(1)}>
                <ArrowRight size={20} />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
