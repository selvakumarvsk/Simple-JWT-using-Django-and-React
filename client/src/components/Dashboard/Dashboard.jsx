// import axios from 'axios'
import React, { useEffect, useState } from 'react'
import AxiosInstance from '../../AxiosInstance'

const Dashboard = () => {

const [info,setInfo] = useState({})
const [errors,setErrors] = useState({})

    const accessToken = localStorage.getItem('accessToken')
    useEffect(()=>{
        const fetch =async()=> {
            try{
                const response = await AxiosInstance.get(`/producted/`, 
                    // {
                    // headers: {
                    //     Authorization: `Bearer ${accessToken}`
                    // }}
                )
                setInfo(response.data)
                console.log('success==>',response.data)
            }catch(error){
                setErrors(error.response.data)
                console.error(error.response.data)
            }
        }
        fetch();
    },[accessToken])
  return (
    <>
        <div className='row d-flex justify-content-center vh-100 align-items-center'>
        {errors.detail ?( <p className="text-danger text-center">{errors.detail}</p>):(
        <div className='col-md-6 bg-secondary p-4 text-light'>
            <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi doloribus quam error quidem asperiores voluptatum 
                fugiat sunt vero consectetur qui cum et, laboriosam aliquid eaque? Minus libero facere cumque suscipit, non earum
                beatae assumenda praesentium iste debitis vitae saepe voluptates nisi illo. 
            </p>
            <p>this data is from backend : {info.data}</p>
        </div>)}
    </div>
    </>
  )
}

export default Dashboard