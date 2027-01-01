import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit"
import axios from "axios"
import { useNavigate } from "react-router-dom";


export const loginUser = createAsyncThunk("login/User",
    async (formData) => {
        const response = await axios.post(`${import.meta.env.VITE_baseUrl_api}/signin`,
            formData);

        if (response.data.token) {
            return response.data
        } else {
            alert("please enter your correct credintial")
        }

    }
)

export const myAccountDetails = createAsyncThunk("fetch/accountDetails", async (token) => {

    const res = await axios(`${import.meta.env.VITE_baseUrl_api}/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return res.data
})

const initialState = {
    user: null,
    isAuth: false,
    loading: false,
    error: null}

const authSlice = createSlice({

    name: "auth",
    initialState,
    reducers: {
        logout: () => {
            localStorage.removeItem("token")
            return initialState
        }

    },
    extraReducers: (builder) => {

        builder.addCase(loginUser.fulfilled, (state, {payload}) => {
            localStorage.setItem("token",payload.token)
            state.user = payload.user
            state.isAuth = true
            state.loading = false
        })
        builder.addCase(myAccountDetails.fulfilled, (state, {payload}) => {
            state.user = payload.user
            state.isAuth = true
            state.loading = false
        })

        builder.addMatcher(isAnyOf(loginUser.pending,myAccountDetails.pending), (state) => {
            state.loading = true
        })
        builder.addMatcher(isAnyOf(loginUser.rejected,myAccountDetails.rejected), (state, {error}) => {
            state.loading = false
            state.error = error.message
        })


    }
})

export const { logout } = authSlice.actions;
export default authSlice.reducer;