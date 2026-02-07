import { Span } from 'next/dist/trace'
import React, { useEffect, useState } from 'react'

type countDown ={
   eventDate:number 
}
function CountDownTimer({eventDate}:countDown) {
const [timeLeft,setTimeLeft]= useState<number>(eventDate - Date.now())

useEffect(()=>{
    const timer = setInterval(() => {
        setTimeLeft(eventDate - Date.now())
    }, 1000);
    return ()=> clearInterval(timer)
},[eventDate])

if(timeLeft <=0)return <span className='bg-red-200 text-red-600'>event started</span>


const hours = Math.floor(timeLeft/1000/3600)
const minutes = Math.floor((timeLeft/1000 % 3600) / 60)
const second = Math.floor((timeLeft/1000) % 60)




  return (
    <div className='bg-red-200 text-red-600 font-semibold py-1 px-2 '>
      Starts In : {hours}h : {minutes}m : {second}s
    </div>
  )
}

export default CountDownTimer
