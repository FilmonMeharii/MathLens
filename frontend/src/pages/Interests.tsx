import React, {useState, useEffect} from 'react'

const DEFAULT_INTERESTS = ['Football','Cats','Coding','Horses','Music']

export default function Interests(){
  const [selected, setSelected] = useState<string[]>([])
  const [interests, setInterests] = useState<string[]>(DEFAULT_INTERESTS)

  useEffect(()=>{
    // Ideally fetch from /interests; for now use seeded defaults
    // fetch('/interests').then(r=>r.json()).then(data=>setInterests(data.map((i:any)=>i.name))).catch(()=>{})
  },[])

  const toggle = (name: string) => {
    setSelected(s => s.includes(name) ? s.filter(x=>x!==name) : [...s,name])
  }

  const save = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    user.interests = selected
    localStorage.setItem('user', JSON.stringify(user))
    alert('Interests saved locally (demo)')
  }

  return (
    <div className="card max-w-md mx-auto">
      <h2 className="text-xl font-semibold">Choose your interests</h2>
      <div className="mt-3 grid gap-2">
        {interests.map(i => (
          <label key={i} className={`flex items-center gap-3 p-2 border rounded ${selected.includes(i) ? 'bg-sky-50 border-sky-300' : 'bg-white'}`}>
            <input type="checkbox" checked={selected.includes(i)} onChange={()=>toggle(i)} />
            <span>{i}</span>
          </label>
        ))}
      </div>
      <div className="flex justify-end mt-4">
        <button className="btn" onClick={save}>Save interests</button>
      </div>
    </div>
  )
}
