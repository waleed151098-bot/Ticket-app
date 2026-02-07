import { handler } from "next/dist/build/templates/app-page";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { arrayBuffer } from "stream/consumers";

export const get = query({
  args:{},
  handler:async(ctx)=>{
   return await ctx.db.query('events').filter((q)=>q.eq(q.field('is_cancelled'),undefined)).collect()
  }
})


export const getById = query({
  args:{
  eventId : v.id("events")
  },
  handler:async(ctx ,{eventId})=>{
  return  await ctx.db.get(eventId)
  }
  
})


export const createEventMutation = mutation({
  args:{
     name:v.string(),
        description:v.string(),
        price:v.number(),
        totalTickets:v.number(),
        location:v.string(),
        eventDate:v.number(),
        userId:v.string(),
        imageStorageId:v.optional(v.id("_storage")),
  },
  handler:async(ctx,args)=>{
return await ctx.db.insert('events',{
  name: args.name,
  userId: args.userId,
  description: args.description,
  price: args.price,
  totalTickets: args.totalTickets,
  location: args.location,
  eventDate: args.eventDate,
  imageStorageId:args.imageStorageId!
})
  }
})