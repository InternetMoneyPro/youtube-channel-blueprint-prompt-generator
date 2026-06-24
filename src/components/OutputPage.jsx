import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  BookOpen,
  Copy,
  Check,
  Download,
  Terminal,
  FileCode,
  ChevronDown,
} from 'lucide-react'
import { buildUserAnswers, SYSTEM_PROMPT, generateFullPrompt } from '../generatePrompt'

export default function OutputPage({ answers, onEdit }) {
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(true)

  const userAnswers = useMemo(() => buildUserAnswers(answers), [answers])
  const fullPrompt = useMemo(() => generateFullPrompt(answers), [answers])

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(fullPrompt)
    } catch {
      // Fallback for older browsers / insecure contexts
      const ta = document.createElement('textarea')
      ta.value = fullPrompt
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const saveTxt = () => {
    const blob = new Blob([fullPrompt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'faceless-youtube-blueprint-prompt.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto w-full max-w-4xl pb-16">
      <button
        onClick={onEdit}
        className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Edit Answers
      </button>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-edge bg-card">
          <BookOpen className="h-7 w-7 text-brand" />
        </div>
        <h1 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
          Your <span className="text-brand">Faceless YouTube</span> Blueprint
        </h1>
        <p className="mt-2 text-slate-400">
          Follow the instructions below to build your faceless YouTube channel.
        </p>
      </motion.div>

      {/* Instructions */}
      <div className="mt-8 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-brand">✦</span>
          <h2 className="text-lg font-bold text-white">Instructions</h2>
        </div>
        <ol className="space-y-2 text-slate-300">
          <li>1. Click <span className="font-semibold text-white">"Copy Full Prompt"</span>.</li>
          <li>2. Open your Notebook in NotebookLM.</li>
          <li>
            3. In the left <span className="font-semibold text-white">Sources</span> column, click{' '}
            <span className="font-semibold text-white">Add sources → Copied text</span>, paste, then{' '}
            <span className="font-semibold text-white">Insert</span>.
          </li>
          <li>
            <span className="font-semibold text-amber-400">Important:</span> add it as a{' '}
            <span className="font-semibold text-white">source</span> — do <span className="italic">not</span>{' '}
            paste it into the chat box (the chat box has a character limit and won't submit a prompt this long).
          </li>
          <li>
            4. In the chat, type{' '}
            <span className="font-mono text-white">"Follow the instructions in the source and begin Step 1"</span>{' '}
            to start your blueprint.
          </li>
        </ol>

        <div className="mt-6 space-y-3">
          <button
            onClick={copyAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brandLight px-5 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-110"
          >
            {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
            {copied ? 'Copied to clipboard!' : 'Copy Full Prompt'}
          </button>
          <button
            onClick={saveTxt}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-edge bg-card px-5 py-3.5 font-medium text-slate-200 transition hover:bg-edge"
          >
            <Download className="h-5 w-5" />
            Save as .txt
          </button>
        </div>
      </div>

      {/* Section 1 */}
      <div className="mt-6 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <Terminal className="h-5 w-5 text-brand" />
          <h2 className="text-lg font-bold text-white">Section 1: User Answers</h2>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-base/70 p-5 font-mono text-[13px] leading-relaxed text-slate-300">
{userAnswers}
        </pre>
      </div>

      {/* Section 2 */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-edge bg-panel/60">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between p-6 sm:px-8"
        >
          <span className="flex items-center gap-2">
            <FileCode className="h-5 w-5 text-brand" />
            <span className="text-lg font-bold text-white">Section 2: System Prompt</span>
          </span>
          <ChevronDown
            className={`h-5 w-5 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
          />
        </button>
        {open && (
          <div className="px-6 pb-6 sm:px-8">
            <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-base/70 p-5 font-mono text-[13px] leading-relaxed text-slate-300">
{SYSTEM_PROMPT}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
