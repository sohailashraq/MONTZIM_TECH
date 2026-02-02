
import { useState } from 'react';

export type View = 'home' | 'products' | 'product-detail' | 'services' | 'about' | 'contact' | 'developer';

export function useNavigation() {
  const [view, setView] = useState<View>('home');
  const [params, setParams] = useState<any>({});

  const navigate = (newView: View, newParams: any = {}, scrollToTop: boolean = true) => {
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setView(newView);
    setParams(newParams);
  };

  return { view, params, navigate };
}