import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

const DEFAULT_TITLE = 'ATSIRAYA — Pure Nature, Global Essence.';

export function usePageMeta({ title, description }: PageMetaOptions) {
  useEffect(() => {
    document.title = title ? `${title} | ATSIRAYA` : DEFAULT_TITLE;

    let metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;
  }, [title, description]);
}
