import { useState } from 'react'
import Sidebar from './components/Sidebar'
import ToolSelect from './components/ToolSelect'
import Wizard from './components/Wizard'
import OutputPage from './components/OutputPage'
import CloneGuide from './components/CloneGuide'
import { TOTAL_STEPS, CLONE_VALUE } from './data'

const INITIAL_ANSWERS = {
  approach: '', // '🚀 Build from scratch' | '📺 Clone an existing channel'
  experience: '',
  niche: '',
  nicheOther: '',
  topic: '',
  hasName: '', // 'yes' | 'no'
  channelName: '',
  monetisation: [],
  frequency: '',
}

// view: 'tool' | 'wizard' | 'output' | 'clone'
export default function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [view, setView] = useState('tool')
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState(INITIAL_ANSWERS)

  const isClone = answers.approach === CLONE_VALUE

  const startWizard = () => {
    setStep(1)
    setView('wizard')
  }

  const handleNext = () => {
    // Clone is a short 2-step path (product → clone choice) → guide.
    // It does not run the build-from-scratch quiz, mirroring the original.
    if (step === 2 && isClone) {
      setView('clone')
    } else if (step < TOTAL_STEPS) {
      setStep((s) => s + 1)
    } else {
      setView('output')
    }
  }

  const handlePrev = () => {
    if (step > 1) setStep((s) => s - 1)
    else setView('tool')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-base text-slate-200">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <main className="flex-1 overflow-y-auto">
        <div className="px-6 py-10 sm:px-10 lg:px-14">
          {view === 'tool' && <ToolSelect onSelect={startWizard} />}

          {view === 'wizard' && (
            <Wizard
              step={step}
              answers={answers}
              setAnswers={setAnswers}
              onPrev={handlePrev}
              onNext={handleNext}
              onBackToTool={() => setView('tool')}
            />
          )}

          {view === 'output' && (
            <OutputPage
              answers={answers}
              onEdit={() => {
                setStep(TOTAL_STEPS)
                setView('wizard')
              }}
            />
          )}

          {view === 'clone' && (
            <CloneGuide
              onBack={() => {
                setStep(2)
                setView('wizard')
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}
