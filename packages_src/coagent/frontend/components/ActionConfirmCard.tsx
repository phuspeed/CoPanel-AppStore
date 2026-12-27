import * as Icons from 'lucide-react';
import type { Lang } from '../i18n';
import { COPY } from '../i18n';

export interface PendingAction {
  action_id: string;
  tool: string;
  args: Record<string, unknown>;
  title: string;
  command_preview: string;
  risk?: string;
  diff_preview?: string;
  working_directory?: string;
  reason?: string;
  auto_backup?: boolean;
  status?: 'pending' | 'running' | 'done' | 'failed' | 'cancelled';
  resultSummary?: string;
  resultOutput?: string;
  backupPath?: string;
  exitCode?: number;
}

function renderDiffLines(diffText: string) {
  const lines = diffText.split('\n');
  return lines.map((line, idx) => {
    let cls = 'text-slate-200';
    if (line.startsWith('+++') || line.startsWith('---')) {
      cls = 'text-slate-400 font-semibold';
    } else if (line.startsWith('@@')) {
      cls = 'text-sky-300';
    } else if (line.startsWith('+')) {
      cls = 'bg-emerald-500/15 text-emerald-300';
    } else if (line.startsWith('-')) {
      cls = 'bg-red-500/15 text-red-300';
    }
    return (
      <div key={idx} className={`px-1.5 whitespace-pre ${cls}`}>
        {line || ' '}
      </div>
    );
  });
}

export default function ActionConfirmCard({
  action,
  language,
  onApprove,
  onCancel,
}: {
  action: PendingAction;
  language: Lang;
  onApprove: (id: string) => void;
  onCancel: (id: string) => void;
}) {
  const t = COPY[language];
  const status = action.status || 'pending';
  const risk = (action.risk || 'medium').toLowerCase();

  const riskBadge =
    risk === 'high'
      ? {
          label: t.riskHigh,
          cls: 'border-red-500/40 bg-red-500/15 text-red-700 dark:text-red-300',
        }
      : risk === 'low'
        ? {
            label: t.riskLow,
            cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
          }
        : {
            label: t.riskMedium,
            cls: 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
          };

  const borderCls =
    risk === 'high'
      ? 'border-red-500/40 bg-red-500/5'
      : risk === 'low'
        ? 'border-emerald-500/40 bg-emerald-500/5'
        : 'border-amber-500/40 bg-amber-500/10';

  const isFileEdit = action.tool === 'write_or_edit_file';
  const hideRawArgs =
    isFileEdit ||
    action.tool === 'run_shell_command' ||
    !action.args ||
    Object.keys(action.args).length === 0;

  return (
    <div className={`mt-3 rounded-xl border p-3 ${borderCls}`}>
      <div className="flex items-start gap-2.5">
        <Icons.ShieldAlert
          className={`mt-0.5 h-5 w-5 shrink-0 ${
            risk === 'high' ? 'text-red-500' : risk === 'low' ? 'text-emerald-500' : 'text-amber-500'
          }`}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              {t.actionPending}
            </div>
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${riskBadge.cls}`}
            >
              {t.risk}: {riskBadge.label}
            </span>
          </div>

          <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {action.title}
          </div>

          {(action.working_directory || action.reason) && (
            <div className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {action.working_directory && (
                <div>
                  <span className="font-medium">{t.workingDir}:</span>{' '}
                  <code className="rounded bg-black/10 px-1 py-0.5 dark:bg-white/10">
                    {action.working_directory}
                  </code>
                </div>
              )}
              {action.reason && (
                <div>
                  <span className="font-medium">{t.reason}:</span> {action.reason}
                </div>
              )}
            </div>
          )}

          {action.auto_backup && (
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-700 dark:text-sky-300">
              <Icons.Archive className="h-3.5 w-3.5 shrink-0" />
              {t.autoBackupNote}
            </div>
          )}

          <div className="mt-2">
            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t.command}
            </div>
            <pre className="mt-1 overflow-x-auto rounded-lg bg-slate-950 p-2.5 font-mono text-xs text-emerald-300">
              {action.command_preview}
            </pre>
          </div>

          {action.diff_preview && (
            <div className="mt-2">
              <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.diffPreview}
              </div>
              <div className="mt-1 max-h-64 overflow-auto rounded-lg bg-slate-950 py-2 font-mono text-[11px] leading-relaxed">
                {renderDiffLines(action.diff_preview)}
              </div>
            </div>
          )}

          {!hideRawArgs && (
            <pre className="mt-2 overflow-x-auto rounded-lg bg-white/60 p-2 text-[11px] text-slate-700 dark:bg-black/30 dark:text-slate-300">
              {JSON.stringify(action.args, null, 2)}
            </pre>
          )}

          {action.resultSummary && (
            <div className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-200">
              <div>{action.resultSummary}</div>
              {typeof action.exitCode === 'number' && (
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t.exitCode}: <code className="font-mono">{action.exitCode}</code>
                </div>
              )}
              {action.backupPath && (
                <div className="text-[11px] text-sky-700 dark:text-sky-300">
                  {t.backupSaved}: <code className="font-mono">{action.backupPath}</code>
                </div>
              )}
              {action.resultOutput && (
                <div className="mt-1">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    {t.output}
                  </div>
                  <pre className="mt-1 max-h-48 overflow-auto rounded-lg bg-slate-950/95 p-2 font-mono text-[11px] text-slate-200">
                    {action.resultOutput}
                  </pre>
                </div>
              )}
            </div>
          )}

          {status === 'pending' && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onApprove(action.action_id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
              >
                <Icons.Check className="h-3.5 w-3.5" />
                {t.approve}
              </button>
              <button
                type="button"
                onClick={() => onCancel(action.action_id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
              >
                <Icons.X className="h-3.5 w-3.5" />
                {t.cancel}
              </button>
            </div>
          )}
          {status === 'running' && (
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <Icons.Loader2 className="h-3.5 w-3.5 animate-spin" />
              {t.actionRunning}
            </div>
          )}
          {status === 'done' && (
            <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Icons.CheckCircle2 className="h-3.5 w-3.5" />
              {t.actionDone}
            </div>
          )}
          {status === 'failed' && (
            <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              <Icons.XCircle className="h-3.5 w-3.5" />
              {t.actionFailed}
            </div>
          )}
          {status === 'cancelled' && (
            <div className="mt-2 text-xs text-slate-500">{t.actionCancelled}</div>
          )}
        </div>
      </div>
    </div>
  );
}
