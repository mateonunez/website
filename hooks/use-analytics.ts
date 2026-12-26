'use client';

import { useEffect } from 'react';
import { trackContent } from '@/lib/analytics';

export function useScrollDepthTracking(title: string, isArticle = false) {
  useEffect(() => {
    if (!isArticle) return;
    const article = document.querySelector('article[aria-labelledby="article-title"]');
    if (!article) return;
    let last = 0;
    function handleScroll() {
      const { top, height } = article.getBoundingClientRect();
      if (height <= 0) return;
      const percent = (100 * (window.innerHeight - top)) / height;
      for (const depth of [25, 50, 75, 100]) {
        if (depth <= last || percent < depth) continue;
        last = depth;
        if (depth === 100) trackContent.articleCompleted(title, depth);
        else trackContent.articleScrolled(title, depth);
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [title, isArticle]);
}
