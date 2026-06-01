import { ScanPageType } from '@api/groups/scan/req-res.types.ts';

const LAST_SCAN_RESULT_KEY = 'visualGuard:lastScanResult';

type StoredScanResult = {
  pageUrl: string;
  result: ScanPageType['response'];
  savedAt: string;
};

const saveLastScanResult = (data: StoredScanResult): Promise<void> => {
  return chrome.storage.local.set({
    [LAST_SCAN_RESULT_KEY]: data,
  });
};

const getLastScanResult = (): Promise<StoredScanResult | null> => {
  return chrome.storage.local
    .get(LAST_SCAN_RESULT_KEY)
    .then((storageResult) => {
      const result = storageResult as Partial<
        Record<typeof LAST_SCAN_RESULT_KEY, StoredScanResult>
      >;

      return result[LAST_SCAN_RESULT_KEY] ?? null;
    });
};

const clearLastScanResult = (): Promise<void> => {
  return chrome.storage.local.remove(LAST_SCAN_RESULT_KEY);
};

export type { StoredScanResult };
export { clearLastScanResult, getLastScanResult, saveLastScanResult };
