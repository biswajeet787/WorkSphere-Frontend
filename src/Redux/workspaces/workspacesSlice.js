import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export const fetchWorkspaces = createAsyncThunk("fetch/workspaces", async (token) => {

    const response = await axios(`${import.meta.env.VITE_baseUrl_api}/workspaces`, {
        headers: { Authorization: `Bearer ${token}` }
    })

    return response.data
})

const initialState = {
    workspaces: null,
    currentWorkspace: null,
    loading: false,
    error: null,
}

const workspaceSlice = createSlice({
    name: "workspace",
    initialState,
    reducers: {
        setCurrentWorkspace: (state, { payload }) => {
            state.currentWorkspace = payload
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchWorkspaces.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(fetchWorkspaces.fulfilled, (state, action) => {
            const { workspaces } = action.payload;

            state.workspaces = workspaces;
            state.loading = false;
            state.error = null

            state.currentWorkspace = workspaces[0]._id
        })
        builder.addCase(fetchWorkspaces.rejected, (state, { error }) => {
            state.error = error;
            state.loading = false
        })
    }
})

export const { setCurrentWorkspace } = workspaceSlice.actions
export default workspaceSlice.reducer