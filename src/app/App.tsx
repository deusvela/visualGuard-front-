import { ApiClient } from '@api/apiClient.ts';
import { ScanPageType, VisualIssue } from '@api/groups/scan/req-res.types.ts';
import { createBaselineFormData } from '@utilities/createBaselineFormData.ts';
import { createScanFormData } from '@utilities/createScanFormData.ts';
import { getActiveTab } from '@utilities/getActiveTab.ts';
import {
  clearLastScanResult,
  getLastScanResult,
  saveLastScanResult,
} from '@utilities/scanStorage.ts';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import BaselineActions from '@/components/BaselineActions/BaselineActions.tsx';
import ErrorCard from '@/components/ErrorCard/ErrorCard';
import ReportActions from '@/components/ReportActions/ReportActions';
import ScanResultPanel from '@/components/ScanResultPanel/ScanResultPanel.tsx';

const App = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [pageUrl, setPageUrl] = useState('unknown-page');
  const [baselineExists, setBaselineExists] = useState(false);
  const [baselineId, setBaselineId] = useState<string | null>(null);

  const [scanResult, setScanResult] = useState<ScanPageType['response'] | null>(
    null
  );
  const [issues, setIssues] = useState<VisualIssue[]>([]);

  const [isScanning, setIsScanning] = useState(false);
  const [isSavingBaseline, setIsSavingBaseline] = useState(false);
  const [isDeletingBaseline, setIsDeletingBaseline] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const isBaselineActionDisabled = isSavingBaseline || isDeletingBaseline;
  const isScanDisabled =
    !baselineExists || isScanning || isBaselineActionDisabled;

  const hasDiff = Boolean(scanResult?.diffImageUrl);

  useEffect(() => {
    let currentPageUrl = 'new-page';

    getActiveTab()
      .then((activeTab) => {
        currentPageUrl = activeTab?.url ?? 'new-page';

        setPageUrl(currentPageUrl);

        return Promise.all([
          ApiClient.scan.getBaselineStatus({
            pageUrl: currentPageUrl,
          }).promise,
          getLastScanResult(),
        ]);
      })
      .then(([baselineStatus, storedScanResult]) => {
        setBaselineExists(baselineStatus.exists);
        setBaselineId(baselineStatus.baselineId);

        if (storedScanResult?.pageUrl === currentPageUrl) {
          setScanResult(storedScanResult.result);
          setIssues(storedScanResult.result.issues);
        }
      })
      .catch((error: unknown) => {
        console.error(error);
        setError('Не удалось получить состояние эталона');
      });
  }, []);

  const handleSaveCurrentAsBaseline = () => {
    setIsSavingBaseline(true);
    setError(null);

    createScanFormData()
      .then(({ formData, pageUrl }) => {
        setPageUrl(pageUrl);

        return ApiClient.scan.saveBaseline(formData);
      })
      .then((result) => {
        setBaselineExists(true);
        setBaselineId(result.baselineId);
        setScanResult(null);
        setIssues([]);

        return clearLastScanResult();
      })
      .catch((error: unknown) => {
        console.error(error);
        setError('Не удалось сохранить эталон');
      })
      .finally(() => {
        setIsSavingBaseline(false);
      });
  };

  const handleUploadBaselineClick = () => {
    fileInputRef.current?.click();
  };

  const handleBaselineFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsSavingBaseline(true);
    setError(null);

    const formData = createBaselineFormData({
      file,
      pageUrl,
    });

    ApiClient.scan
      .saveBaseline(formData)
      .then((result) => {
        setBaselineExists(true);
        setBaselineId(result.baselineId);
        setScanResult(null);
        setIssues([]);

        return clearLastScanResult();
      })
      .catch((error: unknown) => {
        console.error(error);
        setError('Не удалось загрузить эталон');
      })
      .finally(() => {
        setIsSavingBaseline(false);
        event.target.value = '';
      });
  };

  const handleDeleteBaseline = () => {
    if (!baselineId) {
      return;
    }

    setIsDeletingBaseline(true);
    setError(null);

    ApiClient.scan
      .deleteBaseline({ baselineId })
      .then(() => {
        setBaselineExists(false);
        setBaselineId(null);
        setScanResult(null);
        setIssues([]);

        return clearLastScanResult();
      })
      .catch((error: unknown) => {
        console.error(error);
        setError('Не удалось удалить эталон');
      })
      .finally(() => {
        setIsDeletingBaseline(false);
      });
  };

  const handleScan = () => {
    setIsScanning(true);
    setError(null);

    createScanFormData()
      .then(({ formData, pageUrl }) => {
        setPageUrl(pageUrl);

        return ApiClient.scan.scanPage(formData).then((result) => ({
          result,
          pageUrl,
        }));
      })
      .then(({ result, pageUrl }) => {
        setScanResult(result);
        setIssues(result.issues);

        return saveLastScanResult({
          pageUrl,
          result,
          savedAt: new Date().toISOString(),
        });
      })
      .catch((error: unknown) => {
        console.error(error);
        setError(
          baselineExists
            ? 'Не удалось выполнить проверку страницы'
            : 'Сначала необходимо сохранить или загрузить эталон'
        );
      })
      .finally(() => {
        setIsScanning(false);
      });
  };

  const getDiffUrl = () => {
    if (!scanResult?.diffImageUrl) {
      return null;
    }

    return `${import.meta.env.VITE_API_URL}${scanResult.diffImageUrl}`;
  };

  const handleOpenDiff = () => {
    const diffUrl = getDiffUrl();

    if (!diffUrl) {
      return;
    }

    chrome.tabs.create({ url: diffUrl });
  };

  const handleExportReport = () => {
    if (!scanResult) {
      return;
    }

    const report = {
      pageUrl,
      generatedAt: new Date().toISOString(),
      result: scanResult,
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'visual-guard-report.json';
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main className='flex h-[560px] w-[390px] flex-col bg-slate-950 p-4 text-white'>
      <input
        ref={fileInputRef}
        type='file'
        accept='image/png,image/jpeg'
        className='hidden'
        onChange={handleBaselineFileChange}
      />

      <header className='flex select-none items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold'>Visual Guard</h1>
          <p className='text-xs text-slate-400'>
            Ваш персональный визуальный контроль приложения
          </p>
        </div>

        <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold'>
          VG
        </div>
      </header>

      <div className='custom-scrollbar mt-4 min-h-0 flex-1 overflow-y-auto pr-1'>
        <BaselineActions
          baselineExists={baselineExists}
          isBaselineActionDisabled={isBaselineActionDisabled}
          onSaveCurrentAsBaseline={handleSaveCurrentAsBaseline}
          onUploadBaseline={handleUploadBaselineClick}
          onDeleteBaseline={handleDeleteBaseline}
        />

        <ScanResultPanel
          isScanning={isScanning}
          scanResult={scanResult}
          issuesCount={issues.length}
          error={error}
        />

        <section className='mt-4 space-y-3'>
          {issues.length > 0 ? (
            issues.map((issue) => <ErrorCard key={issue.id} issue={issue} />)
          ) : (
            <div className='rounded-xl border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500'>
              Найденные отличия будут отображены здесь
            </div>
          )}
        </section>
      </div>

      <div className='border-t border-slate-800 pt-4'>
        <button
          type='button'
          disabled={isScanDisabled}
          onClick={handleScan}
          className='w-full select-none rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500'
        >
          {isScanning ? 'Сканирование...' : 'Сканировать страницу'}
        </button>

        <div className='mt-3'>
          <ReportActions
            disabled={!scanResult}
            hasDiff={hasDiff}
            onOpenDiff={handleOpenDiff}
            onExportReport={handleExportReport}
          />
        </div>
      </div>
    </main>
  );
};

export default App;
