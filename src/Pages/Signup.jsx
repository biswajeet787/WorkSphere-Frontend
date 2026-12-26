import React from 'react'

const Signup = () => {
    function handleSubmit(e){
    
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name='name'/>
        <input type="email" name='email'/>
        <input type="password" name='password'/>
        <input type="password" name='confirmPassword'/>
        <button type='submit'>Sign up</button>
      </form>
    </div>
  )
}

export default Signup
