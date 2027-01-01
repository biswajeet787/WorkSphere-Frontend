import { fetchProjects, fetchSearchProjects } from '@/Redux/projectsSlice/projectSlice';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Skeleton } from "@/components/ui/skeleton"
import { LiquidButton } from "@/components/ui/liquid-button"
import { Plus, Search } from 'lucide-react'
import ProjectCard from '@/Components/ProjectCard';

const Project = () => {

  const [search, setSearch] = useState("");

  const { currentWorkspace } = useSelector((state) => state.workspaces);
  const { projects, loading } = useSelector((state) => state.projects)
  const dispatch = useDispatch();

  const projectsInprogress = projects?.filter((item) => item.status === "in progress").length || 0
  const projectsCompleted = projects?.filter((item) => item.status === "completed").length || 0

  useEffect(() => {
    dispatch(fetchProjects(currentWorkspace))
    setSearch("")
  }, [currentWorkspace])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search) {
        dispatch(fetchSearchProjects(currentWorkspace))
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [search])

  if (loading) {
    return (
      <div className='flex items-center justify-center h-full'>
        <div className="flex w-full max-w-xs flex-col gap-7">
          <div className="flex flex-col gap-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-8 w-full" />
          </div>
          <div className="flex flex-col gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-full" />
          </div>
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    )
  }

  return (
    <div className='space-y-4'>

      <div className='lg:flex justify-between items-center'>
        <div>
          <h1 className='font-bold text-4xl'>Projects</h1>
          <p>Manage and track your team projects</p>
        </div>
        <LiquidButton variant="accent" size="default" className="text-lg">
          <Plus /> New Projects
        </LiquidButton>
      </div>

      <div className='grid lg:grid-cols-3 gap-4'>
        <div className='flex justify-between bg-white border-2 p-4 rounded-lg '>
          <h1>Total Projects</h1>
          <h1>{projects?.length}</h1>
        </div>
        <div className='flex justify-between bg-white border-2 p-4 rounded-lg'>
          <h1>Projects in Progress</h1>
          <h1>{projectsInprogress}</h1>
        </div>
        <div className='flex justify-between bg-white border-2 p-4 rounded-lg'>
          <h1>Projects Completed</h1>
          <h1>{projectsCompleted}</h1>
        </div>
      </div>

      <nav className='flex'>
        <fieldset className='flex border-1 rounded-lg pt-1 pb-1 pr-2 pl-2 bg-white border-2'>
          <Search />
          <input type="text" className='outline-none border-none' placeholder='Search projects...' onChange={(e) => setSearch(e.target.value)} value={search} />
        </fieldset>
        <select name="status" id="projectStatus" className='outline-none hidden bg-white border-2 rounded-lg lg:block'>
          <option value="">All Statuses</option>
          <option value="planning">Planning</option>
          <option value="in progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </nav>

      <div className='grid grid-cols-2'>
        {
          projects?.map((item) => {
            return <ProjectCard item={item} />
          })
        }
      </div>

    </div>)
}

export default Project