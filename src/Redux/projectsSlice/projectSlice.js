import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProjects = createAsyncThunk("fetch/Projects", async (workspace) => {
    const res = await axios(`${import.meta.env.VITE_baseUrl_api}/workspaces/${workspace}/projects`);

    return res.data;
})

export const fetchSearchProjects = createAsyncThunk("fetch/searchProjects", async ({workspace,search}) => {
    const res = await axios(`${import.meta.env.VITE_baseUrl_api}/workspaces/${workspace}/projects?search=${search}`);       
    return res.data;
})

const initialState = {
    projects: null,
    loading: true,
    error: null,
    searchProjects: null,
}

const projectsSlice = createSlice({
    name: "project",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProjects.fulfilled, (state, { payload }) => {
            state.projects = payload.projects;
            state.loading=false
        })
        builder.addCase(fetchSearchProjects.fulfilled, (state, { payload }) => {
            state.searchProjects = payload.projects;
            state.loading=false
        })

        builder.addMatcher(isAnyOf(fetchSearchProjects.pending, fetchSearchProjects.pending),(state)=>{
            state.loading=true
            state.error=null
        })

        builder.addMatcher(isAnyOf(fetchProjects.rejected,fetchSearchProjects.rejected),(state,{error})=>{
            state.loading=false
            state.error=error.message
        })
    }
})

export default projectsSlice.reducer