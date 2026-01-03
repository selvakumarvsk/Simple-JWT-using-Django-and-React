import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL

const AxiosInstance = axios.create({
    baseURL:baseURL,
    headers:{
        "Content-Type":"application/json",
    }
})

//request intercepter
AxiosInstance.interceptors.request.use(function (config) {
    const accessToken = localStorage.getItem('accessToken')
    if(accessToken){
        config.headers['Authorization'] = `Bearer ${accessToken}`
    }
    console.log(config)
    return config;
  }, function (error) {
    return Promise.reject(error);
  })


//response intercepter
AxiosInstance.interceptors.response.use(function onFulfilled(response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  //handle failed response
  async function(error) {
    const orginalRequest = error.config
    if(error.response.status === 401 && !orginalRequest.retry){
        orginalRequest.retry=true
        const refreshToken = localStorage.getItem('refreshToken')
        try{
            const response = await AxiosInstance.post(`token/refresh/`,{refresh:refreshToken})
            localStorage.setItem('accessToken',response.data.access)
            orginalRequest.headers['Authorization'] = `Bearer ${response.data.access}`
            return AxiosInstance(orginalRequest)
        }catch(error){
            console.error(error.response.data)
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
        }
    }
    return Promise.reject(error);
  });


export default AxiosInstance