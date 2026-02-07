import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { error } from "console";
import { Award } from "lucide-react";

export const ticketBuy = mutation({
    args:{
userId:v.string(),
eventId:v.id("events"),
buyerName:v.string(),
buyerEmail:v.string(),
buyerPhone:v.string(),
buyerAddress:v.string(),
amount:v.number(),
quantity:v.number(),
purchasedAt:v.number(),
 status:v.union(
        v.literal("valid"),
        v.literal("cancelled")
       ),

    },
    handler:async(ctx,args)=>{
        const event =await ctx.db.get(args.eventId)
        if(event.totalTickets < args.quantity){
       throw new Error('Not Enough Tickets available')
        }
        const ticket= await ctx.db.insert('tickets',{
          userId:args.userId,
           status:args.status,
          eventId:args.eventId,
         buyerName:args.buyerName,
         buyerEmail:args.buyerEmail,
         buyerPhone:args.buyerPhone,
         buyerAddress:args.buyerAddress,
           amount:args.amount,
         quantity:args.quantity,
         purchasedAt:args.purchasedAt,  
        })
        await ctx.db.patch(args.eventId,{
          totalTickets : event.totalTickets - args.quantity  
        })
    }
    
})



export const getUserTicketWithEvent = query({
  args:{
    userId:v.string()
  },
  handler:async(ctx,{userId})=>{
    const tickets = await ctx.db.query("tickets").filter(q=>q.eq(q.field('userId'),userId)).collect()
   return await Promise.all(tickets.map(async(ticket)=>{
    const event = await ctx.db.get(ticket.eventId)
    return{...ticket,event}
   }))
  }
})




export const ticketsResalle = mutation({
  args:{
eventId:v.id('events'),
ticketId:v.id('tickets'),
price:v.number()

  },
  handler:
    async(ctx ,{eventId,ticketId,price})=>{
      const ticket = await ctx.db.get(ticketId)
      await ctx.db.patch(ticketId,{
status:'cancelled',
resalePrice:price,



    })
    const event = await ctx.db.get(eventId)
    if(event){
      const quantity = ticket?.quantity??1
      await ctx.db.patch(eventId,{
     totalTickets:event.totalTickets + quantity
      })
    }
    }
  
})