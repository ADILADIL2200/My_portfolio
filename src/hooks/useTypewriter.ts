import { useEffect, useState } from 'react';

interface TypewriterOptions {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function useTypewriter({
  words,
  typingSpeed = 58,
  deletingSpeed = 32,
  pauseMs = 1900,
}: TypewriterOptions): string {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  const wordsSignature = words.join('|');

  useEffect(() => {
    setWordIndex(0);
    setDisplayed(words[0] ?? '');
    setIsDeleting(false);
    // Reset cleanly whenever translated words change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsSignature]);

  useEffect(() => {
    if (words.length <= 1) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];

    let delay = isDeleting ? deletingSpeed : typingSpeed;
    if (!isDeleting && displayed === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && displayed === '') {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayed === currentWord) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && displayed === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }

      const nextLength = isDeleting ? displayed.length - 1 : displayed.length + 1;
      setDisplayed(currentWord.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, displayed, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
}
