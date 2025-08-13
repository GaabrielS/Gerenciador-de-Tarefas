import { useState } from "react"

function AddTask({onAddTaskSubmit}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
    <input type="text" placeholder="Digite o título da tarefa" className="border border-emerald-700 px-4 p-2 rounded-md" value={title} onChange={(event) => setTitle(event.target.value)}/>
    <input type="text" placeholder="Digite a descrição da tarefa" className="border border-emerald-700 px-4 p-2 rounded-md" value={description} onChange={(event) => setDescription(event.target.value)}/>
    <button onClick={() => {
      if (!title.trim() || !description.trim()) {
        return alert("Preencha o título e a descrição da tarefa.")
      }
    
      onAddTaskSubmit(title, description)
      setTitle("")
      setDescription("")
    }} className="bg-emerald-500 text-white px-4 py-2 rounded-md font-medium cursor-pointer">Adicionar</button>
  </div>
  )
  
}

export default AddTask