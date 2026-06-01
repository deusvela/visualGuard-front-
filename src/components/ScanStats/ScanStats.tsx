import { ScanStatsProps } from '@/components/ScanStats/ScanStats.types.ts';

const formatPercent = (value: number | null) => {
  if (value === null) {
    return '—';
  }

  return `${Math.round(value * 100)}%`;
};

const formatNumber = (value: number | null) => {
  if (value === null) {
    return '—';
  }

  return value.toFixed(3);
};

const ScanStats = ({ result }: ScanStatsProps) => {
  return (
    <div className='mt-3 grid grid-cols-3 gap-2 text-center'>
      <div className='rounded-xl bg-slate-950 p-2'>
        <p className='select-none text-[10px] uppercase tracking-wide text-slate-500'>
          Сходство
        </p>
        <p className='mt-1 text-sm font-semibold text-white'>
          {formatPercent(result.similarity)}
        </p>
      </div>

      <div className='rounded-xl bg-slate-950 p-2'>
        <p className='select-none text-[10px] uppercase tracking-wide text-slate-500'>
          Структура
        </p>
        <p className='mt-1 text-sm font-semibold text-white'>
          {formatNumber(result.ssimScore)}
        </p>
      </div>

      <div className='rounded-xl bg-slate-950 p-2'>
        <p className='select-none text-[10px] uppercase tracking-wide text-slate-500'>
          Нейросеть
        </p>
        <p className='mt-1 text-sm font-semibold text-white'>
          {formatNumber(result.embeddingDistance)}
        </p>
      </div>
    </div>
  );
};

export default ScanStats;
