import { Check, ArrowLeft, ArrowRight } from 'lucide-react'

export function ProgressBar({ step, total }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-edge">
      <div
        className="h-full rounded-full bg-gradient-to-r from-brand to-brandLight transition-all duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

// Single-select option card with optional emoji and detail line.
export function OptionCard({ selected, onClick, emoji, title, detail, multi = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left transition ${
        selected
          ? 'border-brand bg-brand/10 ring-1 ring-brand'
          : 'border-edge bg-card hover:border-slate-600 hover:bg-card/60'
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        {emoji && <span className="text-lg leading-none">{emoji}</span>}
        <span className="min-w-0">
          <span className="block font-semibold text-white">{title}</span>
          {detail && <span className="mt-0.5 block text-sm text-slate-400">{detail}</span>}
        </span>
      </span>
      <span
        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${
          multi ? 'rounded-md' : 'rounded-full'
        } ${
          selected
            ? 'border-brand bg-brand text-white'
            : 'border-slate-600 text-transparent group-hover:border-slate-500'
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    </button>
  )
}

export function WizardFooter({ onPrev, onNext, nextLabel = 'Next', nextDisabled, isFinal }) {
  return (
    <div className="mt-8 flex items-center justify-between border-t border-edge pt-6">
      <button
        type="button"
        onClick={onPrev}
        className="flex items-center gap-2 rounded-lg border border-edge bg-card px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-edge"
      >
        <ArrowLeft className="h-4 w-4" />
        Previous
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className={`flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition ${
          nextDisabled
            ? 'cursor-not-allowed bg-edge text-slate-500'
            : isFinal
              ? 'bg-gradient-to-r from-brand to-brandLight text-white shadow-lg shadow-brand/30 hover:brightness-110'
              : 'bg-brand text-white shadow-lg shadow-brand/30 hover:brightness-110'
        }`}
      >
        {nextLabel}
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  )
}
