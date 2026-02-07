'use client'
import { api } from '@/convex/_generated/api'
import { useUser } from '@clerk/nextjs'
import { useQuery } from 'convex/react'
import React from 'react'
import TicketCard from '../_componants/TicketCard'

function page() {
    const {user}= useUser()
    const userId = user?.id
    const tickets = useQuery(api.tickets.getUserTicketWithEvent ,userId? {userId} :"skip")


    if(!userId){
        <div className='p-6 text-center'>Please LogIn To Website</div>
    }
    if(tickets?.length ===0){
        <div className='text-center'>You Dont Have Any Ticket</div>
    }
    if(tickets === undefined){
        return <div className='flex items-center justify-center'>
            <div className='border w-18 h-18 rounded-full animate-spin border-green-500'>
            </div>
        </div>
    }
  return (
    <div className='mx-auto max-w-4xl p-5  space-y-6'>
        <h1 className='font-bold  text-2xl text-[#9cbe75] border w-fit p-2 shadow-md rounded-lg'>My Ticket</h1>
    <div className='grid md:grid-cols-2 gap-7'>
      {tickets.filter((ticket)=>ticket.status === 'valid').
      map((ticket ,index)=>(
        <TicketCard key={index} ticket={ticket}/>
      ))
      }
    </div>
    </div>
  )
}

export default page
