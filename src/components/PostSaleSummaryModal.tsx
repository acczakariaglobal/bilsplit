import { CheckCircle2, Sparkles, Wallet, X } from 'lucide-react'
import { formatRM } from '../lib/engine'
import type { ReminderItem, SaleLog } from '../types'
import { ReminderBanner } from './ReminderBanner'

interface PostSaleSummaryModalProps {
  sale: SaleLog
  reminders: ReminderItem[]
  onMarkPaid: (billId: string) => void
  onClose: () => void
}

export function PostSaleSummaryModal({
  sale,
  reminders,
  onMarkPaid,
  onClose,
}: PostSaleSummaryModalProps) {
  const newlyFullBills = sale.allocations.filter((a) => a.reachedFull)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-emerald-600 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Sale Logged &amp; Auto-Split Complete</h2>
              <p className="text-xs text-emerald-100 tabular-nums">
                {sale.date} &middot; Total {formatRM(sale.amount)} ({sale.allocationPercent}% bill split)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Split Summary Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-medium text-slate-500">Allocated to Bills</p>
              <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums">
                {formatRM(sale.totalAllocatedToBills)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Across {sale.allocations.length} bill{sale.allocations.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
              <p className="flex items-center gap-1 text-xs font-medium text-emerald-700">
                <Wallet className="h-3.5 w-3.5" />
                Net Cash Buffer
              </p>
              <p className="mt-1 text-xl font-bold text-emerald-900 tabular-nums">
                +{formatRM(sale.netCashBufferAdded)}
              </p>
              <p className="mt-0.5 text-xs text-emerald-700">
                {sale.surplusToBuffer > 0
                  ? `Includes ${formatRM(sale.surplusToBuffer)} rollover`
                  : 'Kept for operations & profit'}
              </p>
            </div>
          </div>

          {/* Exact Waterfall Allocations */}
          {sale.allocations.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                How This Sale Was Split
              </h3>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {sale.allocations.map((alloc) => (
                  <div
                    key={alloc.billId}
                    className="flex items-center justify-between px-3.5 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900">{alloc.billName}</span>
                        {alloc.reachedFull && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" />
                            100% Ready
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {formatRM(alloc.beforeAmount)} &rarr; {formatRM(alloc.afterAmount)} of{' '}
                        {formatRM(alloc.targetAmount)}
                      </p>
                    </div>
                    <span className="font-bold text-emerald-700 tabular-nums">
                      +{formatRM(alloc.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {newlyFullBills.length > 0 && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <span className="font-semibold">Milestone reached!</span>{' '}
              {newlyFullBills.map((b) => b.billName).join(', ')} just hit 100% funded and{' '}
              {newlyFullBills.length === 1 ? 'is' : 'are'} ready to pay.
            </div>
          )}

          {/* Automatic Reminders Right After Logging Sale */}
          <div>
            <h3 className="mb-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
              Automatic Bill Reminders ({reminders.length})
            </h3>
            <ReminderBanner reminders={reminders} onMarkPaid={onMarkPaid} compact />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
