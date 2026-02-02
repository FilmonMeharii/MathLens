import React from 'react'

export default function ProblemCard({problem}:{problem:{id:number,text:string,meta?:any}}){
  return (
    <div className="p-4 border rounded bg-white">
      <div className="text-sm text-slate-600">Problem #{problem.id}</div>
      <div className="mt-2 text-lg font-medium">{problem.text}</div>
    </div>
  )
}
