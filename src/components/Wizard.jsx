import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import {
  TOTAL_STEPS,
  CLONE_VALUE,
  APPROACH_OPTIONS,
  EXPERIENCE_OPTIONS,
  NICHE_OPTIONS,
  MONETISATION_OPTIONS,
  FREQUENCY_OPTIONS,
} from '../data'
import { ProgressBar, OptionCard, WizardFooter } from './ui'

const stepVariants = {
  enter: { opacity: 0, y: 16 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
}

export default function Wizard({ step, answers, setAnswers, onPrev, onNext, onBackToTool }) {
  const update = (patch) => setAnswers((a) => ({ ...a, ...patch }))

  // Clone is a 2-step path (product → clone choice); build-from-scratch runs all steps.
  const isClone = answers.approach === CLONE_VALUE
  const effectiveTotal = isClone ? 2 : TOTAL_STEPS
  const isFinalStep = step === effectiveTotal
  const nextLabel = isFinalStep
    ? isClone
      ? 'Get Clone Guide'
      : 'Generate Prompt'
    : 'Next'

  const toggleMonetisation = (value) => {
    setAnswers((a) => {
      const set = new Set(a.monetisation || [])
      set.has(value) ? set.delete(value) : set.add(value)
      // Preserve the canonical option order for stable output.
      const ordered = MONETISATION_OPTIONS.filter((o) => set.has(o.value)).map((o) => o.value)
      return { ...a, monetisation: ordered }
    })
  }

  const canProceed = () => {
    switch (step) {
      case 1: // product type — locked to Faceless YouTube Channel
        return true
      case 2: // approach — clone vs build from scratch
        return !!answers.approach
      case 3:
        return !!answers.experience
      case 4:
        return answers.niche && (answers.niche !== '✍️ Something else' || answers.nicheOther?.trim())
      case 5:
        return !!answers.topic?.trim()
      case 6:
        return answers.hasName === 'no' || (answers.hasName === 'yes' && answers.channelName?.trim())
      case 7:
        return answers.monetisation && answers.monetisation.length > 0
      case 8:
        return !!answers.frequency
      default:
        return false
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header */}
      <button
        onClick={onBackToTool}
        className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="mb-2 flex items-end justify-between">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Building with <span className="text-brand">NotebookLM</span>
        </h1>
        <span className="text-sm font-medium text-slate-400">
          {step} of {effectiveTotal}
        </span>
      </div>
      <ProgressBar step={step} total={effectiveTotal} />

      {/* Step body */}
      <div className="mt-8 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {step === 1 && <StepProductType />}
            {step === 2 && (
              <StepApproach answers={answers} update={update} />
            )}
            {step === 3 && (
              <StepChoice
                title="What is your current experience with starting a faceless YouTube channel?"
                options={EXPERIENCE_OPTIONS.map((o) => ({
                  value: o.value,
                  emoji: o.dot,
                  title: o.label,
                  detail: o.detail,
                }))}
                selected={answers.experience}
                onSelect={(v) => update({ experience: v })}
              />
            )}
            {step === 4 && (
              <StepNiche answers={answers} update={update} />
            )}
            {step === 5 && (
              <StepText
                title="Do you have an idea of what your channel will be about?"
                placeholder="e.g. Explaining complex AI tools in simple terms for beginners..."
                value={answers.topic || ''}
                onChange={(v) => update({ topic: v })}
              />
            )}
            {step === 6 && (
              <StepChannelName answers={answers} update={update} />
            )}
            {step === 7 && (
              <StepMulti
                title="How do you plan to monetise your channel?"
                subtitle="Select all that apply."
                options={MONETISATION_OPTIONS}
                selected={answers.monetisation || []}
                onToggle={toggleMonetisation}
              />
            )}
            {step === 8 && (
              <StepChoice
                title="How often do you plan to upload videos?"
                options={FREQUENCY_OPTIONS.map((o) => ({
                  value: o.value,
                  emoji: o.emoji,
                  title: o.label,
                }))}
                selected={answers.frequency}
                onSelect={(v) => update({ frequency: v })}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <WizardFooter
          onPrev={onPrev}
          onNext={onNext}
          nextDisabled={!canProceed()}
          isFinal={isFinalStep}
          nextLabel={nextLabel}
        />
      </div>
    </div>
  )
}

/* ---------- Step bodies ---------- */

function StepHeading({ children, subtitle }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{children}</h2>
      {subtitle && <p className="mt-2 text-sm text-slate-400">{subtitle}</p>}
    </div>
  )
}

function StepProductType() {
  return (
    <div>
      <StepHeading>What type of digital product are you most interested in creating?</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-brand bg-brand/10 px-5 py-4 ring-1 ring-brand">
          <span className="flex items-center gap-3">
            <span className="text-lg">🎬</span>
            <span className="font-semibold text-white">Faceless YouTube Channel</span>
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
            Selected
          </span>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-400">
        This generator is purpose-built for launching a faceless YouTube channel — so this is locked
        in. Click <span className="font-medium text-slate-300">Next</span> to continue.
      </p>
    </div>
  )
}

function StepApproach({ answers, update }) {
  return (
    <div>
      <StepHeading>Do you want to clone an existing channel or build one from scratch?</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        {APPROACH_OPTIONS.map((o) => (
          <OptionCard
            key={o.value}
            selected={answers.approach === o.value}
            onClick={() => update({ approach: o.value })}
            emoji={o.emoji}
            title={o.label}
            detail={o.detail}
          />
        ))}
      </div>
      {answers.approach === CLONE_VALUE && (
        <p className="mt-4 text-sm text-slate-400">
          You'll get a step-by-step guide plus a NotebookLM instruction document. You'll gather a
          few details from the channel you want to model (banner, profile picture, top thumbnails,
          and the channel URL), add them to NotebookLM, and it will coach you through rebuilding it
          — keeping your channel original and distinct.
        </p>
      )}
    </div>
  )
}

function StepChoice({ title, options, selected, onSelect }) {
  return (
    <div>
      <StepHeading>{title}</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <OptionCard
            key={o.value}
            selected={selected === o.value}
            onClick={() => onSelect(o.value)}
            emoji={o.emoji}
            title={o.title}
            detail={o.detail}
          />
        ))}
      </div>
    </div>
  )
}

function StepNiche({ answers, update }) {
  return (
    <div>
      <StepHeading>What niche do you have knowledge in?</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        {NICHE_OPTIONS.map((o) => (
          <OptionCard
            key={o.value}
            selected={answers.niche === o.value}
            onClick={() => update({ niche: o.value })}
            emoji={o.emoji}
            title={o.label}
          />
        ))}
      </div>
      {answers.niche === '✍️ Something else' && (
        <input
          autoFocus
          type="text"
          value={answers.nicheOther || ''}
          onChange={(e) => update({ nicheOther: e.target.value })}
          placeholder="Type your niche..."
          className="mt-4 w-full rounded-xl border border-edge bg-card px-4 py-3 text-white outline-none ring-brand transition focus:border-brand focus:ring-1"
        />
      )}
    </div>
  )
}

function StepText({ title, placeholder, value, onChange }) {
  return (
    <div>
      <StepHeading>{title}</StepHeading>
      <textarea
        autoFocus
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-none rounded-xl border border-edge bg-card px-4 py-3 text-white outline-none ring-brand transition placeholder:text-slate-500 focus:border-brand focus:ring-1"
      />
      <p className="mt-3 text-sm text-slate-500">
        Not sure yet? Describe it loosely — NotebookLM will help you refine it.
      </p>
    </div>
  )
}

function StepChannelName({ answers, update }) {
  return (
    <div>
      <StepHeading>Do you already have a name for your channel?</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        <OptionCard
          selected={answers.hasName === 'yes'}
          onClick={() => update({ hasName: 'yes' })}
          emoji="✅"
          title="Yes — I already have a name"
        />
        <OptionCard
          selected={answers.hasName === 'no'}
          onClick={() => update({ hasName: 'no', channelName: '' })}
          emoji="❌"
          title="No — I need name suggestions"
        />
      </div>
      {answers.hasName === 'yes' && (
        <input
          autoFocus
          type="text"
          value={answers.channelName || ''}
          onChange={(e) => update({ channelName: e.target.value })}
          placeholder="Enter your channel name..."
          className="mt-4 w-full rounded-xl border border-edge bg-card px-4 py-3 text-white outline-none ring-brand transition focus:border-brand focus:ring-1"
        />
      )}
      {answers.hasName === 'no' && (
        <p className="mt-4 text-sm text-slate-400">
          No problem — your generated prompt will ask NotebookLM to suggest 10 brandable channel
          names tailored to your niche and topic.
        </p>
      )}
    </div>
  )
}

function StepMulti({ title, subtitle, options, selected, onToggle }) {
  return (
    <div>
      <StepHeading subtitle={subtitle}>{title}</StepHeading>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <OptionCard
            key={o.value}
            multi
            selected={selected.includes(o.value)}
            onClick={() => onToggle(o.value)}
            emoji={o.emoji}
            title={o.label}
          />
        ))}
      </div>
    </div>
  )
}
