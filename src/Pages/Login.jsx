import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, logout } from '../Redux/authSlice/authSlice';
import useForm from '../customHook/useForm';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const {formData,handleChange,handleReset}=useForm({
    email:"",
    password:""
  })

  const navigate=useNavigate();
   
  const auth=useSelector((state)=>state.auth);
  console.log(auth);
  
  const dispatch=useDispatch();
  function handleSubmit(e){
    e.preventDefault();
    dispatch(loginUser(formData));
    handleReset()
  }

  if (auth.isAuth) {
    return navigate('/dashboard')
  }
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder='Enter your email' name='email' required className='border-2' onChange={(e)=>handleChange(e)} value={formData.email}/>
        <input type="password" placeholder='Enter your password' name='password' required className='border-2' onChange={(e)=>handleChange(e)} value={formData.password}/>
        <button type='submit'>Sign In</button>
      </form>
    </div>
  )
}

export default Login
