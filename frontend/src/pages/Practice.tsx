import React, {useState} from 'react'
import ProblemCard from '../components/ProblemCard'

export default function Practice(){
  const [tab, setTab] = useState<'practice'|'history'>('practice')
  const [problem, setProblem] = useState<string | null>(null)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)

  const fetchNext = async () => {
    setFeedback(null)
    try {
      const res = await fetch('/practice/next?userId=1')
      const data = await res.json()
      setProblem(data.text)
    } catch (err) {
      console.error(err)
      setProblem('Error fetching problem')
    }
  }

  const submit = async () => {
    if (!answer) return setFeedback('Enter an answer')
    setFeedback(answer === '42' ? 'Correct (demo)' : 'Try again (demo)')
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Practice</h2>
          <p className="mt-1 text-sm text-slate-600">Personalized problems using students' interests</p>
        </div>
        <div className="tabs">
          <button className={`tab ${tab==='practice'?'active':''}`} onClick={()=>setTab('practice')}>Practice</button>
          <button className={`tab ${tab==='history'?'active':''}`} onClick={()=>setTab('history')}>History</button>
        </div>
      </div>

      {tab === 'practice' && (
        <div className="mt-4">
          <div className="flex gap-3">
            <button className="btn" onClick={fetchNext}>Get Next Problem</button>
            <button className="btn" onClick={()=>{ setProblem(null); setFeedback(null); setAnswer('')}}>Reset</button>
          </div>

          {problem ? (
            <div className="mt-4">
              <ProblemCard problem={{id: 1, text: problem}} />
              <div className="mt-3 flex gap-2">
                <input className="form-input" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Type answer" />
                <button className="btn" onClick={submit}>Submit</button>
              </div>
              {feedback && <div className="mt-2 text-sm text-slate-700">{feedback}</div>}
            </div>
          ) : (
            <div className="mt-6 text-sm text-slate-500">No problem yet — click "Get Next Problem"</div>
          )}
        </div>
      )}

      {tab === 'history' && (
        <div className="mt-4">
          <div className="text-sm text-slate-600">Recent attempts will appear here (demo).</div>
        </div>
      )}
    </div>
  )
}
