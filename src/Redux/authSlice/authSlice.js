import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"

export const loginUser = createAsyncThunk("login/User",
    async (formData) => {
        const response = await axios.post(`${import.meta.env.VITE_baseUrl_api}/signin`,
            formData);

            if (response.data.token) {
                return response.data
            }else{
                alert("please enter your correct credintial")
            }

    }
)

const initialState = {
    user:null,
    isAuth: false,
    loading: false,
    error: null,
    token: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
        logout:()=>{
           localStorage.removeItem("token")
          return initialState
        }
    },
    extraReducers:(builder)=>{

          builder.addCase(loginUser.pending,(state)=>{
            state.loading=true;
          })

          builder.addCase(loginUser.fulfilled,(state,action)=>{
               const {payload}=action
               localStorage.setItem("token",payload.token)
               state.user=payload.user
               state.token=payload.token
               state.isAuth=true
               state.loading=false
               state.error=null
          })

          builder.addCase(loginUser.rejected,(state,action)=>{
            const {error}=action
            state.loading=false
            state.error=error.message
          })
    }
})

export const {logout}=authSlice.actions;
export default authSlice.reducer;