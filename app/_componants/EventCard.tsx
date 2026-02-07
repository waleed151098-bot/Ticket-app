'use client'
import { api } from '@/convex/_generated/api'
import { Id } from '@/convex/_generated/dataModel'
import useStorage from '@/lib/utils'
import { useQuery } from 'convex/react'
import { Calendar, DollarSign, MapPin, MapPinPen, Ticket } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import CountDownTimer from './CountDownTimer'

function EventCard({eventId , isNextEvent}:{eventId :Id<'events'> , isNextEvent:boolean}) {
  const event = useQuery(api.events.getById,{eventId})
  const imageUrl = useQuery(api.storage.getUrl,event?.imageStorageId?{storageId:event.imageStorageId}:'skip')

  return ( 
    <div className='border p-3 rounded-lg shadow-md mb-3  '>
      <Link href={`/eventDetails/${eventId}`}>
       <div className='h-48 w-full overflow-hidden relative' > 
      <img src={imageUrl} alt={event?.name} className='w-full h-full object-cover'  />

      <div className='absolute right-0 bottom-0'>
      {isNextEvent && event?.eventDate &&<CountDownTimer eventDate={event?.eventDate}/>}
      </div>
         </div>



        <div className='flex flex-col gap-2'>
         
        <h1 className='font-bold'>{event?.name}</h1>
        <p>{event?.description}</p>
           <div className='flex items-center gap-2 text-gray-600'>
               <MapPin/>
               <span>{event?.location}</span>
            </div>
            <div className='flex items-center gap-1 text-gray-600'>
                <Calendar/>
                <span>{event?new Date(event?.eventDate).toLocaleDateString():''}</span>
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2 font-bold text-[#77a843]'>
                <DollarSign/>
                <span>{event?.price}</span>
              </div>
              <div className='flex items-center gap-2 font-bold text-[#7bb141]'>
                <Ticket/>
                {event?.totalTickets===0?(
                 <p className='text-red-600 font-semibold'>SoldOut</p>
                ):(<p>{event?.totalTickets} tickets</p>)
              }
              </div>
            </div>
       
        </div>
     </Link>
    </div>
  )
}

export default EventCard
