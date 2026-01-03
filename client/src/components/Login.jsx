// import axios from "axios"
import { useContext, useState } from "react"
import { AuthContext } from "../AuthProvider"
import { useNavigate } from "react-router-dom"
import AxiosInstance from "../AxiosInstance"

const Login = () => {

    const {setIsLoggedin} = useContext(AuthContext)

    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')
    const [errors,setErrors] = useState({})
    const [loading,setLoading] = useState(false)

    const navigate = useNavigate()

const handleLogin = async(e)=> {
    e.preventDefault()
    const loginData = {
        username,
        password
    }

    try{
        const response = await AxiosInstance.post(`/token/`,loginData)
        setLoading(true)
        setIsLoggedin(true)
        localStorage.setItem('accessToken',response.data.access)
        localStorage.setItem('refreshToken',response.data.refresh)
        navigate('/dashboard')
        // console.log(response.data)
        // console.log('success')
    }catch(error){
        setErrors(error.response.data)
        console.error('error =>',error.response.data)
    }finally{
        setLoading(false)
    }

    console.log(loginData)
}

  return (
    <>
    <div className='container text-light'>
        <div className='row justify-content-center vh-100 align-items-center'>
            <div className='col-md-6 bg-secondary p-4'>
                <h4 className='text-center' >Login User</h4>
                <form onSubmit={handleLogin}>
                    <label htmlFor="username" className='mt-3'>Username</label>
                    <input type="text" className='form-control' value={username} onChange={(e)=>setUsername(e.target.value)} id="username"/>
                    <small>{errors.username && <p className='text-danger'>{errors.username}</p>}</small>
                    <label htmlFor="password" className='mt-3'>Password</label>
                    <input type="password" className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)} id='password'/>
                    <small>{errors.password && <p className='text-danger'>{errors.password}</p>}</small>
                    {errors && <p className="text-danger">{errors.detail}</p>}
                    {!loading?(
                    <button type="submit" className='btn btn-sm btn-dark d-block mx-auto mt-3 px-4'>Login</button>):
                    (<button type="submit" className='btn btn-sm btn-dark d-block mx-auto mt-3 px-4' disabled>Login</button>)}
                </form>
            </div>
        </div>

    </div>
    </>
  )
}

export default Login