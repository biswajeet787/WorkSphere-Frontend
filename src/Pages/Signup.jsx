import React from 'react'
import useForm from '../customHook/useForm'
import axios from 'axios'

const Signup = () => {
  const { formData, handleChange, handleReset } = useForm({ name: "", email: "", password: "", confirmPassword: "" })

  async function signupInDb(userDetails) {
    try {
      await axios.post("http://localhost:3000/api/signup", userDetails);
      alert("Registered sucessfully")
    } catch (error) {
      console.log(error.message);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return alert("Your confirm password should be match with your password")
    }
    signupInDb(formData)
    handleReset()
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input placeholder='enter your name' className='border-2' type="text" name='name' onChange={(e) => handleChange(e)} required />
        <input placeholder='enter your email' className='border-2' type="email" name='email' onChange={(e) => handleChange(e)} required />
        <input placeholder='enter your password' className='border-2' type="password" name='password' onChange={(e) => handleChange(e)} required />
        <input placeholder='enter your confirmPassword' className='border-2' type="password" name='confirmPassword' onChange={(e) => handleChange(e)} required />
        <button className='border-2' type='submit'>Sign up</button>
      </form>
    </div>
  )
}

export default Signup