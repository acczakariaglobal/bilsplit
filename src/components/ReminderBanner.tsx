import {
  AlertOctagon,
  CheckCircle2,
  Clock,
  TrendingDown,
} from 'lucide-react'
import { PRIORITY_LABEL } from '../lib/engine'
import type { ReminderItem, ReminderType } from '../types'

interface ReminderBannerProps {
  reminders: ReminderItem[]
  onMarkPaid: (billId: string) => void
  compact?: boolean
}

const STYLE_MAP: Record<
  ReminderType,
  {
    wrapper: string
    badge: string
    badgeText: string
    icon: typeof AlertOctagon
    iconClass: string
  }
> = {
  overdue: {
    wrapper: 'border-rose-200 bg-rose-50/80',
    badge: 'bg-rose-100 text-rose-800',
    badgeText: 'Overdue',
    icon: AlertOctagon,
    iconClass: 'text-rose-600',
  },
  ready: {
    wrapper: 'border-emerald-200 bg-emerald-50/80',
    badge: 'bg-emerald-100 text-emerald-800',
    badgeText: '100% Funded',
    icon: CheckCircle2,
    iconClass: 'text-emerald-600',
  },
  due_soon: {
    wrapper: 'border-amber-200 bg-amber-50/80',
    badge: 'bg-amber-100 text-amber-800',
    badgeText: 'Due Soon',
    icon: Clock,
    iconClass: 'text-amber-600',
  },
  behind_pace: {
    wrapper: 'border-orange-200 bg-orange-50/80',
    badge: 'bg-orange-100 text-orange-800',
    badgeText: 'Behind Pace',
    icon: TrendingDown,
    iconClass: 'text-orange-600',
  },
}

export function ReminderBanner({ reminders, onMarkPaid, compact = false }: ReminderBannerProps) {
  if (reminders.length === 0) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-sm text-emerald-900">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
        <div>
          <span className="font-semibold">All caught up!</span> No overdue, due-soon, or behind-pace bills right now.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      {reminders.map((item) => {
        const style = STYLE_MAP[item.type]
        const Icon = style.icon
        return (
          <div
            key={item.id}
            className={`flex flex-col gap-2.5 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${style.wrapper}`}
          >
            <div className="flex items-start gap-3">
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconClass}`} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${style.badge}`}>
                    {style.badgeText}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {PRIORITY_LABEL[item.priority]} Priority
                  </span>
                </div>
                <p className={`mt-1 font-semibold text-slate-900 ${compact ? 'text-sm' : 'text-sm sm:text-base'}`}>
                  {item.title}
                </p>
                <p className="text-xs text-slate-600 sm:text-sm">{item.detail}</p>
              </div>
            </div>

            {item.isFullyFunded && (
              <button
                type="button"
                onClick={() => onMarkPaid(item.billId)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Paid
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
