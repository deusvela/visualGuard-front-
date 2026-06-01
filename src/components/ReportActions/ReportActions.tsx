import { FC } from 'react';
import { ReportActionsProps } from '@/components/ReportActions/ReportActions.types.ts';

const ReportActions: FC<ReportActionsProps> = ({
  onExportReport,
  disabled,
  hasDiff,
  onOpenDiff,
}) => {
  return (
    <div className='flex items-center justify-between gap-2'>
      <button
        type='button'
        disabled={disabled}
        onClick={onExportReport}
        className='select-none cursor-pointer rounded-xl border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800 disabled:pointer-events-none disabled:opacity-50'
      >
        Экспорт отчёта
      </button>

      <button
        type='button'
        disabled={disabled || !hasDiff}
        onClick={onOpenDiff}
        className='select-none cursor-pointer rounded-xl border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800 disabled:pointer-events-none disabled:opacity-50'
      >
        Показать diff
      </button>
    </div>
  );
};

export default ReportActions;
