import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"

export function CreateProjectSheet({ open, onOpenChange }) {
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    
    console.log(open);
    
    const handleSubmit = (e) => {
        e.preventDefault()
        // Dispatch your createProject Redux action here
        console.log({ name, description })

        // Reset and close sheet
        setName("")
        setDescription("")
        onOpenChange(false)
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent>
                <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between">
                    <div>
                        <SheetHeader>
                            <SheetTitle>Create Project</SheetTitle>
                            <SheetDescription>
                                Add details for your new project. Click create when you&apos;re done.
                            </SheetDescription>
                        </SheetHeader>

                        <div className="grid gap-6 px-4 py-6">
                            <div className="grid gap-3">
                                <Label htmlFor="project-name">Project Name</Label>
                                <Input
                                    id="project-name"
                                    placeholder="Website Redesign"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="project-desc">Description</Label>
                                <Input
                                    id="project-desc"
                                    placeholder="Brief overview of the project"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <SheetFooter>
                        <Button type="submit">Create Project</Button>
                        <SheetClose render={<Button type="button" variant="outline">Close</Button>} />
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    )
}
