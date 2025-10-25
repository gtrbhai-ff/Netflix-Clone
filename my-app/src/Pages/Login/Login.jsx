import React, { useState } from 'react'
import './Login.css'
import logo from "../../assets/logo.png"
import { login, signup } from '../../firebase'
import loading_spinner from "../../assets/netflix_spinner.gif"

function Login() {

  const [signstate, setsignstate] = useState("Sign In")
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [loading, setloading] = useState(false)

  const user_auth_btn = async (e) => {
    e.preventDefault()
    setloading(true)
    if (signstate === "Sign In") {
      await login(email, password)
    }
    else {
      await signup(name, email, password)
    }
    setloading(false)
  }

  return (

      loading ? <div className="loading-spinner">
      <img src={loading_spinner} alt='gtr'/>
      </div> :

    <div className='login'>
      <img src={logo} alt='gtr' className='login-logo' />
      <div className="login-form">
        <h1>{signstate}</h1>
        <form>
          {signstate === "Sign Up"
            ? <input
              type="text"
              onChange={(e) => { setname(e.target.value) }}
              value={name}
              placeholder='Your Name'
            />
            : <></>
          }
          <input type="email" placeholder='Email' onChange={(e) => { setemail(e.target.value) }} value={email} />
          <input type="password" placeholder='Password' onChange={(e) => { setpassword(e.target.value) }} value={password} />
          <button onClick={user_auth_btn} type='submit'>{signstate}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>

            <p>Need help ?</p>

          </div>

        </form>

        <div className="form-switch">
          {signstate === "Sign In" ? <p>New to Netflix ? <span onClick={() => { setsignstate("Sign Up") }}>Sign Up Now</span></p>
            : <p>Alredy have account ? <span onClick={() => { setsignstate("Sign In") }}>Sign In Now</span></p>}
        </div>

      </div>
    </div>
  )
}

export default Login
