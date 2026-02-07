'use client'
import { api } from '@/convex/_generated/api'
import { generateUploadeUrl } from '@/convex/storage'
import { useUser } from '@clerk/nextjs'
import { useMutation } from 'convex/react'
import { url } from 'inspector'
import { Span } from 'next/dist/trace'
import React, { useState } from 'react'

function CreateEvent() {
    const [name , setName]=useState('')
    const [description , setDescription]=useState('')
    const [location , setLocation]=useState('')
    const [eventDate , setEventDate]=useState('')
    const [price , setPrice]=useState(0)
    const [totalTickets , setTotalTickets]=useState(0)
    const [imageFile , setImageFile]=useState<File |null>(null)
    const [previewUrl , setPreviewUrl]=useState<string |null>(null)

const {user} = useUser()
const generateUploadeUrl =useMutation(api.storage.generateUploadeUrl)
const createEventMutation = useMutation(api.events.createEventMutation)

    const handleSubmit =async(e:React.FormEvent)=>{
   e.preventDefault();
   const uploadUrl = await generateUploadeUrl()
   const result = await fetch(uploadUrl,{
    method:'POST',
    headers:{"Content-Type":imageFile!.type},
    body:imageFile!
   })

   const {storageId} = await result.json()

   await createEventMutation({
    name,
    description,
    location,
    eventDate:new Date(eventDate).getTime(),
    price, 
    totalTickets,
    imageStorageId:storageId,
    userId:user?.id ||''
   })
   alert('event created')


    }


  return (
    <div className='flex justify-center flex-col items-center min-h-screen p-5 bg-linear-to-br from-gray-100 to-gray-200'>
     <div className='bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden border border-gray-200'>
                 <div className="w-full h-64 bg-gray-100 relative">
          {previewUrl ? (
            <img
              src={previewUrl}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex justify-center items-center h-full text-gray-400 font-semibold">
              No Image Selected
            </div>
          )}
    <label className="absolute bottom-3 right-3 bg-white shadow px-3 py-2 rounded-lg cursor-pointer font-medium text-sm hover:bg-gray-50">
            Upload Image
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0] || null
                setImageFile(file)
                setPreviewUrl(file ? URL.createObjectURL(file) : null)
              }}
            />
          </label>
        </div>
       
        <form onSubmit={handleSubmit} className=' flex flex-col   border rounded-lg p-2 shadow-lg  '>
            <h2 className="text-xl font-bold text-center text-gray-700">Create Event</h2>
      <label htmlFor="name" className='font-bold'>name</label>
      <input type="text" name="" id="name" className='border p-1 rounded-lg bg-white ' onChange={(e)=>setName(e.target.value)} />

      <label htmlFor="description" className='font-bold' >description</label>
      <input type="text" name="" id="description"className='border p-1 rounded-lg bg-white font-bold ' onChange={(e)=>setDescription(e.target.value)} />

      <label htmlFor="location" className='font-bold'>location</label>
      <input type="text" name="" id="location" className='border p-1 rounded-lg bg-white font-bold' onChange={(e)=>setLocation(e.target.value)} />

      <label htmlFor="eventDate" className='font-bold'>eventDate</label>
      <input type="text" name="" id="eventDate" className='border p-1 bg-white rounded-lg font-bold' onChange={(e)=>setEventDate(e.target.value)} />

      <label htmlFor="price" className='font-bold'>price</label>
      <input type="number" name="" id="price" className='border p-1 rounded-lg bg-white font-bold' onChange={(e)=>setPrice(Number(e.target.value))} />

      <label htmlFor="totalTickets" className='font-bold'>totalTickets</label>
      <input type="number" name="" id="totalTickets" className='border rounded-lg bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400' onChange={(e)=>setTotalTickets(Number(e.target.value))} />

     
      
      
      
      <input type="submit" name="" id="file" className='w-full bg-green-500  hover:bg-green-700 text-white font-bold py-3 rounded-lg transition'/>

      </form>

           
        </div>
 
       
     
    </div>
   
  )
}


export default CreateEvent
