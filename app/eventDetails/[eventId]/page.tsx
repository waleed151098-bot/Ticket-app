'use client'
import { api } from '@/convex/_generated/api'
import { Id } from '@/convex/_generated/dataModel'
import { useQuery } from 'convex/react'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'

function EventDetails() {
    const router = useRouter()
    const params=useParams()
    const eventId = params.eventId as Id<'events'>
     const event = useQuery(api.events.getById,{eventId})
     const imageUrl = useQuery(api.storage.getUrl,event?.imageStorageId?{storageId:event.imageStorageId}:'skip')
  return (
    <div className='max-w-4xl m-auto p-6'>
      <div className='w-full h-120 overflow-hidden '>
      <img src={imageUrl} alt={event?.name} className='object-cover w-full h-full' />
      </div>
      <div className='grid md:grid-cols-3 gap-6'>

      <div className='mt-5 md:col-span-2'>
        <h1 className='font-bold text-2xl'>{event?.name}</h1>
        <p className=' text-gray-500'>{event?.description}</p>
         <div className='grid grid-cols-2 gap-6 mt-5'>
        <div>
            <h1 className='font-bold'>Date</h1>
            <p>{new Date(event?.eventDate).toLocaleDateString()}</p>
        </div>
        <div>
          <h1 className='font-bold'>Location</h1>
          <p>{event?.location}</p>
        </div>
        <div>
          <h1 className='font-bold'>Price</h1>
          <p>{event?.price}$</p>
        </div>
        <div>
          <h1 className='font-bold'>TotalTickets</h1>
          <p>{event?.totalTickets}</p>
        </div>
      </div>
        </div>

         <div className='border rounded-2xl shadow-sm mt-10 p-2'>
        {<img src={imageUrl} alt=""  className='w-full h-50 object-cover '/>}
        <h1 className='font-bold'>{event?.name}</h1>
        <p className='text-gray-600'>location: {event?.location}</p>
        <p className='font-bold text-[20px] text-[#9dbc7c] mb-3'>{event?.price}$</p>
        <div>
          {event?.totalTickets === 0 ? 
          ( <button disabled 
            className='text-white cursor-not-allowed bg-red-600 opacity-80 w-full  p-2 rounded-lg '>
              Sold Out</button>):(  <button onClick={()=>router.push(`/checkout/${eventId}`)} className='text-white bg-[#9dbc7c] w-full hover:bg-blue-800 p-2 rounded-lg cursor-pointer transition'>
                Buy Tickets</button>)}
        </div>
       
      </div>
      </div>
     
      </div>
  
  )
}

export default EventDetails
