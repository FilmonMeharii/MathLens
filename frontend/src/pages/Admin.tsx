import React, {useEffect, useState} from 'react'
import AdminCreateForm from '../components/AdminCreateForm'
import ProgressChart from '../components/ProgressChart'

export default function Admin(){
  const [problems, setProblems] = useState<any[]>([])

  useEffect(()=>{
    fetch('/admin/problems').then(r=>r.json()).then(setProblems).catch(()=>{})
  },[])

  const onCreate = (p: any) => setProblems(s => [p, ...s])

  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
      <div className="md:col-span-2">
        <div className="card">
          <h2 className="text-xl font-semibold">Problem templates</h2>
          <p className="text-sm text-slate-500">Create and manage templates</p>
          <div className="mt-4 space-y-3">
            {problems.map(p => (
              <div key={p.id} className="p-3 border rounded bg-white">
                <div className="text-sm text-slate-600">Grade {p.grade} — {p.skillCategory} — difficulty {p.difficulty}</div>
                <div className="mt-1">{p.templateText}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="card">
          <h3 className="text-sm font-medium">Create template</h3>
          <AdminCreateForm onCreate={onCreate} />
        </div>
        <ProgressChart data={[50,55,58,60,65,70]} />
      </aside>
    </div>
  )
}
