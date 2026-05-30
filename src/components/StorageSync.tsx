import { useEffect } from 'react';
import { useData } from '@/context/DataContext';

/** Keeps React state in sync when localStorage changes in the same tab */
export function StorageSync() {
  const { refresh } = useData();

  useEffect(() => {
    const originalSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = (key: string, value: string) => {
      originalSetItem(key, value);
      if (key === 'coop_ms_state') {
        window.dispatchEvent(new Event('coop-storage-update'));
      }
    };
    const onUpdate = () => refresh();
    window.addEventListener('coop-storage-update', onUpdate);
    return () => window.removeEventListener('coop-storage-update', onUpdate);
  }, [refresh]);

  return null;
}
