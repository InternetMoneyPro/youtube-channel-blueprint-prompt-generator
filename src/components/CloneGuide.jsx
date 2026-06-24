import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Copy, Check, Download, Film, FileText, ChevronDown } from 'lucide-react'
import { CLONE_HOW_IT_WORKS, CLONE_CHAT_TRIGGER, CLONE_INSTRUCTION_DOC } from '../generatePrompt'

export default function CloneGuide({ onBack }) {
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)

  const copyTrigger = async () => {
    try {
      await navigator.clipboard.writeText(CLONE_CHAT_TRIGGER)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = CLONE_CHAT_TRIGGER
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadDoc = () => {
    const blob = new Blob([CLONE_INSTRUCTION_DOC], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'notebooklm-clone-instruction-document.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto w-full max-w-4xl pb-16">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-edge bg-card">
          <Film className="h-7 w-7 text-brand" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
          Clone a <span className="text-brand">Faceless YouTube</span> Channel
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-slate-400">
          Gather a few details from the channel you want to model, then let NotebookLM guide you
          through rebuilding it — with your own original assets.
        </p>
      </motion.div>

      {/* How it works */}
      <div className="mt-8 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-brand">✦</span>
          <h2 className="text-lg font-bold text-white">How it works</h2>
        </div>
        <ol className="space-y-3">
          {CLONE_HOW_IT_WORKS.map((stepText, i) => (
            <li key={i} className="flex gap-3 text-slate-300">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                {i + 1}
              </span>
              <span>{stepText}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Actions */}
      <div className="mt-6 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-8">
        <h2 className="mb-1 text-lg font-bold text-white">Your NotebookLM instruction document</h2>
        <p className="mb-5 text-sm text-slate-400">
          Add this as a <span className="font-semibold text-slate-200">source</span> in your
          notebook (Add sources → Copied text, or upload the file) alongside your screenshots and
          the channel URL — <span className="italic">not</span> in the chat box.
        </p>

        <div className="space-y-3">
          <button
            onClick={downloadDoc}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brandLight px-5 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
          >
            <Download className="h-5 w-5" />
            Download Instruction Document (.txt)
          </button>
          <button
            onClick={copyTrigger}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-edge bg-card px-5 py-3.5 font-medium text-slate-200 transition hover:bg-edge"
          >
            {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
            {copied ? 'Copied!' : 'Copy the NotebookLM chat trigger'}
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-base/70 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Chat trigger</p>
          <p className="mt-1 font-mono text-[13px] leading-relaxed text-slate-300">
            "{CLONE_CHAT_TRIGGER}"
          </p>
        </div>
      </div>

      {/* Document preview */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-edge bg-panel/60">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between p-6 sm:px-8"
        >
          <span className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-brand" />
            <span className="text-lg font-bold text-white">Preview the instruction document</span>
          </span>
          <ChevronDown className={`h-5 w-5 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="px-6 pb-6 sm:px-8">
            <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-base/70 p-5 font-mono text-[13px] leading-relaxed text-slate-300">
{CLONE_INSTRUCTION_DOC}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
