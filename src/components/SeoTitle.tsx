import { useEffect } from 'react';

interface SeoTitleProps {
  title: string;
  description?: string;
}

export function usePageMetadata({ title, description }: SeoTitleProps) {
  useEffect(() => {
    document.title = `${title} | GLOBENTRA — Global Trade Network`;
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
