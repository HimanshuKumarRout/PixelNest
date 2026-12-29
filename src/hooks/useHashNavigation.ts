import { useCallback, useEffect, useState } from 'react';
import { buildHash, parseHash, type ParsedHash, type TabId } from '@/lib/utils';

export function useHashNavigation() {
  const [nav, setNav] = useState<ParsedHash>(() =>
    typeof window === 'undefined'
      ? { tab: 'about', item: null, post: null }
      : parseHash(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setNav(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (tab: TabId, opts?: { item?: string | null; post?: string | null; scrollTop?: boolean }) => {
      const nextHash = buildHash(tab, opts);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setNav(parseHash(nextHash));
      }
      if (opts?.scrollTop && !opts.item && !opts.post) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  return {
    activeTab: nav.tab,
    openProjectSlug: nav.item,
    openPostSlug: nav.post,
    navigate,
  };
}
