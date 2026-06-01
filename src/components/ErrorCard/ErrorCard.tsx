import { VisualIssue } from '@api/groups/scan/req-res.types.ts';
import { ErrorCardProps } from '@/components/ErrorCard/ErrorCard.types.ts';

const severityLabel: Record<VisualIssue['severity'], string> = {
  low: 'Низкая',
  medium: 'Средняя',
  critical: 'Критическая',
};

const severityClassName: Record<VisualIssue['severity'], string> = {
  low: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  medium: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  critical: 'bg-red-500/10 text-red-300 border-red-500/20',
};

const ErrorCard = ({ issue }: ErrorCardProps) => {
  return (
    <article className='rounded-xl border border-slate-800 bg-slate-900 p-3'>
      <div className='flex items-start gap-3'>
        <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs text-slate-400'>
          #{issue.id}
        </div>

        <div className='min-w-0 flex-1'>
          <div className='flex items-start justify-between gap-2'>
            <h3 className='text-sm font-medium leading-5 text-white'>
              {issue.title}
            </h3>

            <span className='shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300'>
              {issue.confidence}%
            </span>
          </div>

          <p className='mt-1 text-xs leading-4 text-slate-400'>
            {issue.description}
          </p>

          <div className='mt-2 flex flex-wrap items-center gap-2'>
            <span
              className={`rounded-full border px-2 py-0.5 text-[11px] ${severityClassName[issue.severity]}`}
            >
              {severityLabel[issue.severity]}
            </span>

            {issue.bbox && (
              <span className='rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300'>
                x:{issue.bbox.x}, y:{issue.bbox.y}
              </span>
            )}

            {issue.bbox && (
              <span className='rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300'>
                {issue.bbox.width}×{issue.bbox.height}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ErrorCard;
