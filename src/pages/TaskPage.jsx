import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom"

function TaskPage() {
  const navigate = useNavigate()
  const [seachParams] = useSearchParams();
  const title = seachParams.get("title")
  const description = seachParams.get("description")
  return <div className="h-screen w-screen bg-emerald-700 p-6">
     <div className="w-[500px] mx-auto space-y-4">
      <div className="flex justify-center relative mb-6">
        <button onClick={() => navigate(-1)} className="absolute left-0 top-0 bottom-0 text-slate-100 cursor-pointer">
          <ChevronLeftIcon />
        </button>
        <h1 className="text-3xl text-slate-100 font-bold text-center">Detalhes da Tarefas</h1>
      </div>
        
        <div className="bg-slate-200 p-4 rounded-md">
          <h2 className="text-xl font-bold text-emerald-900">{title}</h2>
          <p className="text-emerald-900">{description}</p>
        </div>
    </div>
  </div>

}

export default TaskPage