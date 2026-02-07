'use client'
import { api } from '@/convex/_generated/api'
import { Id } from '@/convex/_generated/dataModel'
import { useUser } from '@clerk/nextjs'
import { EmailAddress } from '@clerk/nextjs/server'
import { useMutation, useQuery } from 'convex/react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function CheckOut() {
    const {user} = useUser()
    const params =useParams()
    const eventId = params.eventId as Id<'events'>
    const event = useQuery(api.events.getById,{eventId})
    const imageUrl = useQuery(api.storage.getUrl,event?.imageStorageId?{storageId:event.imageStorageId}:"skip")
    const [quantity, setQuantity] = useState(1)
    const [total, setTotal] = useState(0)
    const [timeLeft,setTimeLeft]=useState(600)
    const [formData,setFormData]=useState({
        buyerName:'',
        buyerEmail:'',
        buyerPhone:'',
        buyerAddress:''

    })

    const ticketBuyMutation = useMutation(api.tickets.ticketBuy)

const router = useRouter()
  useEffect(() => {
    if (event) {
      setTotal(event.price * quantity)
    }

  }, [event, quantity])

  useEffect(() => {
    if (timeLeft<=0) { 
   return router.push('/')
    }
    const timer = setTimeout(() =>  setTimeLeft((prev)=>prev - 1) ,1000)
    return ()=>clearTimeout(timer)

  }, [timeLeft , router])


  const handleBuy = async(e:React.FormEvent)=>{
    e.preventDefault()
    if(!user?.id){
   return alert('please logIn');
    }
    if(!event){
       return alert('sadd')
        
    }
    await ticketBuyMutation({
          userId:user?.id,
          eventId,
         buyerName:formData.buyerName,
         buyerEmail:formData.buyerEmail,
         buyerPhone:formData.buyerPhone,
         buyerAddress:formData.buyerAddress,
           amount:total,
           status:'valid',
         quantity:quantity,
         purchasedAt:Date.now()
    })
   alert ('order Completed')
   router.push('/')
  }


  return (
  
    <div className="    flex items-center justify-between   px-80 gap-10 p-5">
      <div className="bg-white rounded-xl shadow-lg  w-[50%] max-w-3xl p-4 border space-y-6">

        {/* Event Image */}
        <div className="w-full h-64 overflow-hidden rounded-xl">
          <img
            src={imageUrl || "https://via.placeholder.com/600x400"}
            className="object-cover w-full h-full"
            alt={event?.name}
          />
        </div>

        {/* Event Title */}
        <h1 className="text-3xl font-bold text-gray-800">{event?.name}</h1>

        {/* Event Info */}
        <div className="space-y-2 text-gray-600">
          <p><span className="font-bold">Location:</span> {event?.location}</p>
          <p>
            <span className="font-bold">Date:</span>{" "}
            {new Date(event?.eventDate).toLocaleDateString()}
          </p>
          <p><span className="font-bold">Price:</span> ${event?.price}</p>
        </div>

        {/* Divider */}
        <div className="border-t pt-4"></div>

        {/* Quantity Selector */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Number of Tickets</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            >
              -
            </button>

            <span className="text-xl font-bold">{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            >
              +
            </button>
          </div>
        </div>

        {/* Total Price */}
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-xl font-bold text-green-600">${total}</span>
        </div>

        {/* Pay Button */}
       

      </div>
     
     <form action="" onSubmit={handleBuy}  className='flex flex-col w-[50%] border p-8 shadow-lg gap-3'>
        <div className='text-red-600 font-semibold' >
        TimeLeft: {Math.floor(timeLeft/60)}:{String(timeLeft % 60).padStart(2,'0')}
     </div>
        <label htmlFor="name">BuyerName</label>
        <input type="text" id='name' className='border rounded-lg p-2' onChange={(e)=>setFormData((prev)=>({...prev,buyerName:e.target.value}))} />

        <label htmlFor="email">Email</label>
        <input type="email" id='email' className='border rounded-lg p-2' onChange={(e)=>setFormData((prev)=>({...prev,buyerEmail:e.target.value}))} />

        <label htmlFor="address">Address</label>
        <input type="text" id='address' className='border rounded-lg p-2' onChange={(e)=>setFormData((prev)=>({...prev,buyerAddress:e.target.value}))} />
        
        
        <label htmlFor="phone">Phone</label>
        <input type="tel" id='phone' className='border rounded-lg p-2' onChange={(e)=>setFormData((prev)=>({...prev,buyerPhone:e.target.value}))} />
         <button
            type='submit' className="w-full py-3 rounded-lg bg-green-600 text-white font-bold text-lg hover:bg-[#88af5f] transition"
        >
          Pay Now
        </button>
      </form>

    </div>
  )
}
  


export default CheckOut
