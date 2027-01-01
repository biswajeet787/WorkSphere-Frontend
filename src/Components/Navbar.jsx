import React, { useEffect, useState } from 'react'
import { BellRing, User, Users, Search } from "lucide-react"
import { useDispatch, useSelector } from 'react-redux'
import { fetchWorkspaces, setCurrentWorkspace } from '../Redux/workspaces/workspacesSlice';
import { fetchSearchProjects } from '../Redux/projectsSlice/projectSlice';
import { fetchSearchTasks } from '../Redux/tasks/tasksSlice';


const Navbar = () => {

    const [search, setSearch] = useState("");
    const token = localStorage.getItem("token")
    const { workspaces, currentWorkspace } = useSelector((state) => state.workspaces);

    const { projects, searchProjects } = useSelector((state) => state.projects)
    const {tasks,searchTasks}=useSelector((state)=>state.tasks)

    const dispatch = useDispatch();

    console.log(currentWorkspace)
    // console.log(searchProjects)

    function handleChanges(e) {
        const { value } = e.target
        dispatch(setCurrentWorkspace(value))
        setSearch("")
    }

    useEffect(() => {
        dispatch(fetchWorkspaces(token))
    }, [])

    useEffect(() => {

        const timer = setTimeout(() => {
            if (search.trim()) {
                dispatch(fetchSearchProjects({ workspace: currentWorkspace, search }))
                dispatch(fetchSearchTasks({workspace:currentWorkspace,search}))
            }
        }, 800);

        return () => clearTimeout(timer)
    }, [search])

    return (
        <nav className='border-b-1 lg:flex justify-between p-3 pr-5 pl-5 space-y-2'>
            <div>
                <fieldset className='flex border-1 pr-3 pl-3 rounded-lg gap-3'>

                    <legend className='font-medium'>Workspace</legend>

                    <Users className='font-bold'/>

                    <select name="workspace" id="workspace" className='border-none font-bold outline-none ' onChange={handleChanges}>
                        {workspaces?.map((item) => {
                            return <option key={item._id} value={item._id}>{item.name}</option>
                        })}
                    </select>

                </fieldset>
            </div>

            <div className='flex justify-between items-center gap-3'>

                <fieldset className='flex border-1 rounded-lg pt-1 pb-1 pr-2 pl-2'>
                    <Search />
                    <input type="text" className='outline-none ' placeholder='Search projects,tasks...' onChange={(e) => setSearch(e.target.value)} value={search} />
                </fieldset>

                <div className='flex gap-3 font-bold'>
                    <BellRing className='hidden lg:block'/>
                    <User />
                </div>

            </div>

        </nav>
    )
}

export default Navbar
