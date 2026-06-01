import { FC } from 'react';
import { BaselineActionsProps } from '@/components/BaselineActions/BaselineActions.types.ts';

const BaselineActions: FC<BaselineActionsProps> = ({
  baselineExists,
  isBaselineActionDisabled,
  onSaveCurrentAsBaseline,
  onUploadBaseline,
  onDeleteBaseline,
}) => {
  return (
    <section className='mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-3'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <p className='select-none text-sm font-medium text-slate-200'>
            {baselineExists ? 'Эталон сохранён' : 'Эталон не выбран'}
          </p>

          <p className='mt-1 line-clamp-2 text-xs leading-4 text-slate-400'>
            {baselineExists
              ? 'Можно выполнить проверку текущего состояния страницы'
              : 'Сохраните текущий вид страницы или загрузите эталонный скриншот'}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] ${
            baselineExists
              ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'
              : 'border-slate-700 bg-slate-800 text-slate-400'
          }`}
        >
          {baselineExists ? 'активно' : 'пусто'}
        </span>
      </div>

      <div className='mt-3 grid grid-cols-3 gap-2'>
        <button
          type='button'
          disabled={isBaselineActionDisabled}
          onClick={onSaveCurrentAsBaseline}
          className='cursor-pointer rounded-xl border border-blue-500/30 bg-blue-500/10 px-2 py-2 text-xs font-medium text-blue-200 transition hover:bg-blue-500/20 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800/40 disabled:text-slate-500 disabled:opacity-60'
        >
          {baselineExists ? 'Обновить' : 'Сохранить'}
        </button>

        <button
          type='button'
          disabled={isBaselineActionDisabled}
          onClick={onUploadBaseline}
          className='cursor-pointer rounded-xl border border-slate-700 bg-slate-900 px-2 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:text-slate-500 disabled:opacity-60'
        >
          Загрузить
        </button>

        <button
          type='button'
          disabled={!baselineExists || isBaselineActionDisabled}
          onClick={onDeleteBaseline}
          className='cursor-pointer rounded-xl border border-red-500/25 bg-red-500/10 px-2 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800/40 disabled:text-slate-500 disabled:opacity-60'
        >
          Удалить
        </button>
      </div>
    </section>
  );
};

export default BaselineActions;
