import React, { useState } from 'react'
import { FolderClosed, Ellipsis } from 'lucide-react'
import {
    Progress,
    ProgressLabel,
    ProgressValue,
} from "@/components/ui/progress"

const ProjectCard = ({ item }) => {

    let StatusPercentage;

    if(item.status == ("in progress")){
        StatusPercentage=56
    }else if(item == ("completed")){
        StatusPercentage=100
    }else{
        StatusPercentage=40
    }

    return (
        <div className='bg-white border-2 rounded-lg p-4'>
            <div className='flex justify-between'>
                <div className='flex'>
                    <FolderClosed />
                    <div>
                        <h1>{item.projectName}</h1>
                        <h1>{item.description}</h1>
                    </div>
                </div>
                <Ellipsis />
            </div>
            <Progress value={StatusPercentage} className="w-full ">
                <ProgressLabel>{item.status}</ProgressLabel>
                <ProgressValue />
            </Progress>
        </div>
    )
}

export default ProjectCard
