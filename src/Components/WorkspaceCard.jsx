import { fetchProjects } from '@/Redux/projectsSlice/projectSlice'
import { fetchTasks } from '@/Redux/tasks/tasksSlice'
import { Users } from 'lucide-react'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from "@/components/ui/button"


const WorkspaceCard = ({item}) => {

  const {projects}=useSelector((state)=>state.projects)
  const {tasks}=useSelector((state)=>state.tasks)
  const dispatch=useDispatch();

  useEffect(()=>{
  dispatch(fetchProjects())
  dispatch(fetchTasks())
  },[])

  return (
    <div className='p-4 bg-white border-2 rounded-lg space-y-2'>
      <div className='flex'>
        <Users/>
        <div>
        <h1>{item.name}</h1>
        <p className='line-clamp-2'>{item.description}</p>
        </div>
      </div>

      <div className='flex justify-between'>
        <h1>{projects?.length || 0}projects . {tasks?.length || 0}tasks</h1>
        <Button variant="destructive">Destructive</Button>
      </div>
    </div>
  )
}

export default WorkspaceCard
