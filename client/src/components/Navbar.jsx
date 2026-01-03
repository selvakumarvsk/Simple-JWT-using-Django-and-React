import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Navbar = () => {
    const {isLoggedin,setIsLoggedin} = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout =()=>{
        setIsLoggedin(false)
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        navigate('/')
    }
  return (
    <>
    <nav className='navbar sticky-top bg-secondary px-4'>
        <Link className='navbar-brand text-light' to={'/home'}>App Title</Link>
        <div>
            {isLoggedin?(<>
            <Link className='btn btn-sm btn-dark' to={'/dashboard'}>Dashboard</Link>
            &nbsp; 
            <button className='btn btn-sm btn-danger' onClick={handleLogout}>Logout</button></>):
            (<>
            <Link className='btn btn-sm btn-dark' to={'/'}>Login</Link>
            &nbsp;
            <Link className='btn btn-sm btn-light' to={'/register'}>Register</Link></>)}
        </div>
    </nav>
    </>
  )
}

export default Navbar