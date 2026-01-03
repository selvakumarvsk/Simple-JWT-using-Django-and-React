// import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AxiosInstance from '../AxiosInstance'

const Register = () => {

const [username,setUsername] = useState('')
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [loading,setLoading] = useState(false)
const [errors,setErrors] = useState({})
const [success,setSuccess] = useState(false)

const navigate = useNavigate()

const handleSubmit = async(e) => {
    e.preventDefault()
    setLoading(true)
    const formData = {
        username,
        email,
        password}

        try{
            const response = await AxiosInstance.post(`/register/`,formData)
            console.log(response.data)
            setSuccess(true)
            setUsername('')
            setEmail('')
            setPassword('')
            navigate('/')
        }catch(error){
            console.error("error :",error.response.data)
            setErrors(error.response.data)
        }finally{
            setLoading(false)
        }

    console.log(formData)
}

  return (
    <>
    <div className='container text-light'>
        <div className='row justify-content-center vh-100 align-items-center'>
            <div className='col-md-6 bg-secondary p-4'>
                <h4 className='text-center'>Create new user</h4>
                <form onSubmit={handleSubmit}>
                <label htmlFor="username" className='mt-3'>Username</label>
                <input type="text" className='form-control' value={username} onChange={(e)=>setUsername(e.target.value)} id='username'/>
                <small>{errors.username && <p className='text-danger'>{errors.username}</p>}</small>
                <label htmlFor="email" className='mt-3'>Email</label>
                <input type="email" className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)} id='email'/>
                <small>{errors.email && <p className='text-danger'>{errors.email}</p>}</small>
                <label htmlFor="password" className='mt-3'>Password</label>
                <input type="password" className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)} id='password' />
                <small>{errors.password && <p className='text-danger'>{errors.password}</p>}</small>
                {success&&<p className='text-success mt-3'>Created successfully</p>}
                {!loading?(
                <button type="submit" className='btn btn-sm btn-dark d-block mx-auto mt-3 px-4'>Register</button>):
                (<button type="submit" className='btn btn-sm btn-dark d-block mx-auto mt-3 px-4' disabled>Register</button>)}
                </form>
            </div>
        </div>
    </div>
    </>
  )
}

export default Register