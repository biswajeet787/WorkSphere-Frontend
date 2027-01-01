import React, { useEffect, useState } from 'react'
import { LiquidButton } from "@/components/ui/liquid-button"
import { useDispatch, useSelector } from 'react-redux'
import { FlipFadeText } from "@/components/ui/flip-fade-text"
import TextAnimation from "@/components/ui/staggerText"
import { KineticTextLoader } from "@/components/ui/kinetic-text-loader"
import { fetchTasks } from '@/Redux/tasks/tasksSlice'
import WorkspaceCard from '@/Components/WorkspaceCard'
import { ChevronLeft, ChevronRight,Plus } from 'lucide-react'
import { fetchProjects } from '@/Redux/projectsSlice/projectSlice'

const Dashboard = () => {
  
  const [currPage,setCurrpage]=useState(1);
  const { user, loading } = useSelector((state) => state.auth);
  const { workspaces, currentWorkspace } = useSelector((state) => state.workspaces)
  const { tasks } = useSelector((state) => state.tasks);


  const perPage=2
  const totalPage=Math.ceil(workspaces?.length/2)

  const startIndex=(currPage-1)*perPage;
  const endIndex=startIndex+perPage;

  const filteredPage=workspaces?.slice(startIndex,endIndex)

  const completedTasks = tasks?.filter((task) => task.status === "completed").length || 0

  const dispatch = useDispatch()

  useEffect(() => {
    if (currentWorkspace) {
      dispatch(fetchProjects(currentWorkspace))
      dispatch(fetchTasks(currentWorkspace))
    }
  }, [currentWorkspace])

  if (loading) {
    return <KineticTextLoader />
  }
  return (
    <div>
      <div className='flex flex-col justify-between items-center lg:flex-row'>
        <div >
          <FlipFadeText
            words={[`Hello, ${user?.name}`, `Hello, ${user?.name}`]}
            className="text-4xl font-bold "
          />

          <h1 divideBy="word" delay={0.2}>
            Open a Workspace to continue working.
          </h1>
        </div>
        <div>
          <LiquidButton variant="accent" size="default" className="text-lg">
            <Plus /> Create New Workspace
          </LiquidButton>
        </div>
      </div>

      <div className='grid grid-rows-1 justify-center lg:grid-cols-3 gap-4'>
        <div className='bg-white border-2 p-3 rounded-lg '>
          <h1>My Workspaces</h1>
          <span>{workspaces?.length}</span>
        </div>
        <div className='bg-white border-2 p-3 rounded-lg'>
          <h1>Assigned Tasks</h1>
          <span>0</span>
        </div>
        <div className='bg-white border-2 p-3 rounded-lg'>
          <h1>Completed Tasks</h1>
          <span>{completedTasks}</span>
        </div>
      </div>

      <div>
        <h1>Your workspaces</h1>

        <div className='flex items-center'>
          <button onClick={()=>setCurrpage((prev)=>prev-1)} disabled={currPage===1}>
          <ChevronLeft/>
          </button>
          <div className='grid grid-cols-2 gap-4'>
            {
              filteredPage?.map((item) => {
                return <WorkspaceCard item={item}/>
              })
            }
          </div>
          <button onClick={()=>setCurrpage((prev)=>prev+1)} disabled={currPage===totalPage}>
          <ChevronRight />
          </button>
        </div>
      </div>

    </div>
  )
}

export default Dashboard