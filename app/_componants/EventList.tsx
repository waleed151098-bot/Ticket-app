'use client'
import { api } from '@/convex/_generated/api'
import { useQuery } from 'convex/react'
import { Calendar, Calendar1 } from 'lucide-react'
import React, { useMemo, useState } from 'react'
import EventCard from './EventCard'

function EventList() {
    const events = useQuery(api.events.get)
    const [searchLocation, setSearchLocation] = useState('')
    const [priceRange, setPriceRange] = useState<[number,number]>([0,1000])

    const upComingEvent = useMemo(()=>{
if(!events)return [];
return events.filter((event)=>event.eventDate > Date.now())
.sort((a,b) => a.eventDate - b.eventDate)
    },[events])


    const nextEvent = upComingEvent.sort((a,b)=>a.eventDate - b.eventDate)[0]


    const filterUpcomingEvents = useMemo(()=>{
      if(!upComingEvent)return[]
      return upComingEvent.filter((event)=>{
       const matchLocation = searchLocation ===""||
       event.location.toLowerCase().includes(searchLocation.toLowerCase())

       const matchPrice = event?.price >= priceRange[0] && event?.price< priceRange[1]

       return matchLocation && matchPrice
        
       
        
      })

    },[upComingEvent,searchLocation,priceRange])
      
    
    const pastEvent = events?.filter((event)=>event.eventDate <= Date.now())


  return (
<div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 '>

  {/* Search events */}
     <div className='flex items-center gap-6 justify-between'>

  
   <input type="text" 
  placeholder='search location'
  value={searchLocation}
  onChange={(e)=>setSearchLocation(e.target.value)}
  className='border p-2 w-full'
  />

 
<div className='flex flex-col w-full'>
  <label htmlFor="price range">`price range :{priceRange[0]}:{priceRange[1]}`</label>
  <input type="range" 
  id={'price range'}
  min={0}
  max={1000}
  value={priceRange[1]}
  onChange={(e)=>setPriceRange([priceRange[0],Number(e.target.value)])
  }
  />
</div>
  
      </div>

  

    <div className='flex items-center justify-between mb-8'>
       <h1 className='text-[#9dbc7c] font-bold text-2xl'>Upcoming Events</h1>
    </div>

    <div className='border px-4 py-2 shadow-sm bg-white rounded-lg border-gray-100'>
    <div className='flex items-center gap-2'>
        <Calendar/>
        <span>{upComingEvent?.length} events</span>
    </div>
    
    </div>


   {filterUpcomingEvents &&filterUpcomingEvents?.length > 0 ?(
  <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8'>
        {filterUpcomingEvents?.map((event)=>(
            <EventCard key={event._id} eventId={event._id} isNextEvent={event._id === nextEvent._id}/>
        ))}
    </div>   
   ):(
    <div className='text-gray-300 text-center'>No Upcoming Event</div>
   )
}


  <div className=' mt-15'>
    <h1 className='text-[#9dbc7c] text-2xl font-bold'>PastEvent</h1>
  </div>
  <div className='border py-2 px-4 bg-white border-gray-100 shadow-sm rounded-lg  '>
    <div className='flex items-center gap-4'>
   <Calendar1/>
   <span>{pastEvent?.length} Past Event</span>
  </div>
  </div>
  {pastEvent &&pastEvent.length > 0 ?(
     <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6  mt-8'>
        {pastEvent.map((event)=>(
            <EventCard key={event._id} eventId={event._id}/>
        ))}
     </div>
  ):(
    <div>No Past Event</div>
  )}

 </div>
  )
}

export default EventList
