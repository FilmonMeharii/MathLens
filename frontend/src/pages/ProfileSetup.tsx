import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProfileSetup(){
  const [grade, setGrade] = useState<number | null>(null)
  const nav = useNavigate()

  const submit = (e: any) => {
    e.preventDefault()
    // store locally until backend user update exists
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    user.grade = grade
    localStorage.setItem('user', JSON.stringify(user))
    nav('/interests')
  }

  return (
    <form onSubmit={submit} className="card max-w-md mx-auto">
      <h2 className="text-xl font-semibold">Profile setup</h2>
      <p className="text-sm text-slate-500">Select your grade</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[1,2,3,4,5,6].map(g => (
          <button key={g} type="button" onClick={()=>setGrade(g)} className={`py-2 rounded border ${grade===g ? 'bg-sky-100 border-sky-400' : 'bg-white'}`}>{g}</button>
        ))}
      </div>
      <div className="flex justify-end mt-4">
        <button className="btn" type="submit" disabled={!grade}>Continue</button>
      </div>
    </form>
  )
}
