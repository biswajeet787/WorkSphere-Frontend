import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchTasks = createAsyncThunk("fetch/tasks", async (workspace) => {
    
    const res = await axios(`${import.meta.env.VITE_baseUrl_api}/workspaces/${workspace}/tasks`)
    
    return res.data
})

export const fetchSearchTasks = createAsyncThunk("fetch/searchTasks", async ({ workspace, search }) => {
    const res = await axios(`${import.meta.env.VITE_baseUrl_api}/workspaces/${workspace}/tasks?search=${search}`)
        
    return res.data
})

const initialState = {
    tasks: null,
    loading: false,
    error: null,
    searchTasks: null
}

const tasksSlice = createSlice({
    name: 'Tasks',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchTasks.fulfilled, (state, { payload }) => {
            console.log(payload.tasks);
            
            state.loading = false
            state.tasks = payload.tasks
        })
        builder.addCase(fetchSearchTasks.fulfilled, (state, { payload }) => {
            state.searchTasks = payload.tasks
            state.loading = false
        })

        builder.addMatcher(isAnyOf(fetchTasks.pending, fetchSearchTasks.pending), (state) => {
            state.loading = true
            state.error = null
        })
        builder.addMatcher(isAnyOf(fetchTasks.rejected, fetchSearchTasks.rejected), (state, { error }) => {
            state.loading = false
            state.error = error.message
        })
    }
})

export default tasksSlice.reducer