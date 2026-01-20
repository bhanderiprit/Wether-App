import React, { useState } from 'react'
import axios from 'axios'

const App = () => {


  const [input, setinput] = useState('')
  const [weather, setweather] = useState('')
  const [err, seterr] = useState('')
const [cityname, setCityname] = useState('')
const [loding, setLoding] = useState(false)
  

  async function fachdata (e){
    e.preventDefault()
    try {

      setLoding(true)
      const res = await axios.get('https://api.openweathermap.org/data/2.5/weather',
        {
          params : {
            q:input,
            APPID: import.meta.env.VITE_WEATHER_KEY
          }
        }
      )


      setweather(res.data.weather[0].main)
      setCityname(res.data.name)
      setLoding(false)
      setinput('')
      seterr('')

      console.log(res);

    } catch (error) {

      seterr(error.response?.data?.message || 'somthing went worng')
      setLoding(false)

    }
 
  }

  if(loding){
    return <h1 className='min-h-screen bg-[#0F2854]  text-[#d6e4e9] flex  flex-col justify-center items-center text-3xl font-bold capitalize'>Loding....</h1>
  }

  if (err) {

    return <h1 className='min-h-screen bg-[#0F2854]  text-[#d6e4e9] flex  flex-col justify-center items-center text-3xl font-bold capitalize'>{err}</h1>
}


  return (
    <div className='min-h-screen bg-[#0F2854]  text-[#d6e4e9] flex  flex-col justify-center items-center'>
      <form onSubmit={fachdata} className='flex  justify-center items-center'> 

        <input type="text" value={input} onChange={(e)=>{setinput(e.target.value)}} placeholder='Enter City' required className='w-[20vw] p-2 border-2 border-amber-50 rounded-md '/>

        <button type="submit" className='text-[#0b1417] bg-[#BDE8F5] p-2.5 rounded-md active:scale-95 transition-transform ml-2'>facth Data</button>

      </form>


      <div className='flex flex-col mt-10 justify-center items-center'>
        {weather && (<>
      
      <h1 className='text-3xl font-bold'>City : {cityname}</h1>
      <h3 className='text-2xl font-bold'>Weather : {weather}</h3></>)}
      </div>

      
    </div>
  )
}

export default App