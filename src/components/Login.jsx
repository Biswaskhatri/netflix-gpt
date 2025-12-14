import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
  const [isSignInForm, setIsSignForm] = useState();

  const toggleSignInForm = () => {
    setIsSignForm(!isSignInForm);
  }
  return (
    <div className=''>
      <Header className="" />
      <div className='absolute'>
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/29b665f6-0a62-4745-b9c2-f617fb7eadc6/web/NP-en-20251208-TRIFECTA-perspective_9b82aaf7-4395-4f83-8707-7433c2d6a1be_large.jpg" alt="bg-img" />
      </div>
      <form className=' w-3/12 absolute my-36 mx-auto p-10 bg-black/80  text-white right-0 left-0'>
        <h1 className='text-3xl font-bold py-4'>{isSignInForm ? "signIn" : "signUp"}</h1>
        {!isSignInForm &&
          <input type='text' placeholder=" Name" className='my-4 p-2 border w-full rounded-sm bg-gray-700' />}
        <input type='email' placeholder="Email or Phone number" className='my-4 p-2 border w-full rounded-sm bg-gray-700' />
        <input type='text' placeholder=" Password" className='my-4 p-2 border w-full rounded-sm bg-gray-700' />
        <button className='p-2 my-4 rounded-lg border bg-red-600 w-full cursor-pointer'>{isSignInForm ? "Sign In" : "Sign Up" }</button>
        <p className='my-2 cursor-pointer' onClick={toggleSignInForm}> {isSignInForm ? "New to Netflix? Sign up Now" : "Already registere ? Sign In Now"}</p>
      </form>


    </div >
  )
}

export default Login
