import React, {useState} from 'react'

export default function AdminCreateForm({onCreate}:{onCreate:(p:any)=>void}){
  const [grade, setGrade] = useState(3)
  const [skillCategory, setSkillCategory] = useState('addition')
  const [difficulty, setDifficulty] = useState(1)
  const [templateText, setTemplateText] = useState('<Name> has <number> <items>. <Action> <number> of them. How many left?')

  const submit = async (e: any) => {
    e.preventDefault()
    try {
      const res = await fetch('/admin/problems', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({grade, skillCategory, curriculumTag: '', templateText, difficulty})})
      const data = await res.json()
      onCreate(data)
      setTemplateText('')
    } catch (err) {
      console.error(err)
      alert('Failed to create')
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <select value={grade} onChange={e=>setGrade(Number(e.target.value))} className="form-input">
          {[1,2,3,4,5,6].map(g=> <option key={g} value={g}>Grade {g}</option>)}
        </select>
        <input value={skillCategory} onChange={e=>setSkillCategory(e.target.value)} className="form-input" />
        <select value={difficulty} onChange={e=>setDifficulty(Number(e.target.value))} className="form-input">
          <option value={1}>Easy</option>
          <option value={2}>Medium</option>
          <option value={3}>Hard</option>
        </select>
      </div>
      <textarea value={templateText} onChange={e=>setTemplateText(e.target.value)} className="form-input" rows={3} />
      <div className="flex justify-end">
        <button className="btn" type="submit">Create template</button>
      </div>
    </form>
  )
}
