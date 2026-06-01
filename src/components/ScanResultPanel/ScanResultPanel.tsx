import { ScanResultPanelProps } from '@/components/ScanResultPanel/ScanResultPanel.types.ts';
import ScanStats from '@/components/ScanStats/ScanStats';

const ScanResultPanel = ({
  isScanning,
  scanResult,
  issuesCount,
  error,
}: ScanResultPanelProps) => {
  const hasIssues = issuesCount > 0;

  const title = isScanning
    ? 'Выполняется проверка страницы'
    : scanResult
      ? hasIssues
        ? `Найдено отличий: ${issuesCount}`
        : 'Визуальных отличий не найдено'
      : 'Проверка ещё не выполнялась';

  const description = scanResult
    ? 'Результаты сформированы на основе SSIM, поиска областей отличий и нейросетевого сравнения признаков'
    : 'После запуска проверки результат появится в этом блоке';

  return (
    <section className='mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-3'>
      <p className='select-none text-sm font-medium text-slate-200'>{title}</p>

      <p className='mt-1 text-xs leading-4 text-slate-400'>{description}</p>

      {scanResult && <ScanStats result={scanResult} />}

      {error && <p className='mt-3 text-xs text-red-300'>{error}</p>}
    </section>
  );
};

export default ScanResultPanel;
