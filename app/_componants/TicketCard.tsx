'use client'
import { api } from '@/convex/_generated/api'
import { useMutation, useQuery } from 'convex/react'
import { AnyMxRecord } from 'dns'
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useRouter } from 'next/navigation'



function TicketCard({ticket}:{ticket : any}) {
const imageUrl = useQuery(api.storage.getUrl,ticket.event?.imageStorageId?
    {storageId:ticket.event.imageStorageId}:'skip')
    const [price,setPrice] =useState("")

 const sellTicket = useMutation(api.tickets.ticketsResalle)   
const [open,setOpen]=useState(false)
const router= useRouter()

const handleSell =async()=>{
  if(!price)return
  await sellTicket({
    ticketId:ticket._id,
    eventId:ticket.eventId,
    price:Number(price)
  })
 

  setOpen(false)
  setPrice("")
}

  return (
    <div className='border rounded-2xl p-2 shadow-md bg-white overflow-hidden'>
        {imageUrl &&
        <img src={imageUrl} alt={ticket.id} className='w-full object-cover h-40' />}
      
<div>
     <h1 className='font-semibold text-lg'>{ticket.event?.name}</h1>
     <h1 className='text-gray-600 '>{ticket.event?.location}</h1>
     <h1 className='text-sm mt-2'>Quantety:{ticket.quantity}</h1>
     <h1 className='mt-2 text-sm'>{ticket.status}</h1>
     <h1 className='mt-2 text-sm'>{new Date(ticket.purchasedAt).toLocaleDateString()}</h1>
</div>
     <Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button className='w-full mt-3  '>Sell Ticket</Button>

  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Sell Your Ticket</DialogTitle>
    
    </DialogHeader>
    
    <Input type='number' placeholder='Enter Price' value={price} onChange={(e)=>setPrice(e.target.value)}/>
    <DialogFooter>
      <Button onClick={handleSell}>Confirm</Button>
    </DialogFooter>

  </DialogContent>
</Dialog>
    </div>
  )
}

export default TicketCard
