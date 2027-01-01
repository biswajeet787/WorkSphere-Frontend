import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice/authSlice";
import workspaceReducers from "./workspaces/workspacesSlice"
import projectReducer from "./projectsSlice/projectSlice"
import taskReducer from "./tasks/tasksSlice"

export const store=configureStore({
    reducer:{
        auth:authReducer,
        workspaces:workspaceReducers,
        projects:projectReducer,
        tasks:taskReducer
    }
})