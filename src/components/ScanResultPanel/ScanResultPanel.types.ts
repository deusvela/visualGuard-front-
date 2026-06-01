import { ScanPageType } from '@api/groups/scan/req-res.types.ts';

type ScanResultPanelProps = {
  isScanning: boolean;
  scanResult: ScanPageType['response'] | null;
  issuesCount: number;
  error: string | null;
};

export type { ScanResultPanelProps };
