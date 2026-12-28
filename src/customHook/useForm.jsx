import React, { useState } from 'react'

const useForm = (initialState) => {

    const [formData,setUserDetails]=useState(initialState);

    function handleChange(e){
     const {name,value}=e.target;
     setUserDetails(prev=>({...prev,[name]:value}))
    }

    function handleReset(){
        setUserDetails(initialState)
    }

  return{
    formData,
    handleChange,
    handleReset
  }
}

export default useForm
