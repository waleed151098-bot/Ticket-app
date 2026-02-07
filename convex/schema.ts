import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
 
    users:defineTable({
     userId:v.string(),   
     email:v.string(),   
     name:v.string(),   
     role:v.union(v.literal('user'),v.literal('admin'))

    })
    .index("by_user_id",["userId"])
    .index("by_email",["email"]),
    
    


    events:defineTable({
        name:v.string(),
        description:v.string(),
        price:v.number(),
        totalTickets:v.number(),
        location:v.string(),
        eventDate:v.number(),
        userId:v.string(),
        imageStorageId:v.optional(v.id("_storage")),
        is_cancelled:v.optional(v.boolean()),
        
      

    }),


    tickets:defineTable({
       eventId:v.id("events"),
       userId:v.string(),
       purchasedAt:v.number(),
       status:v.union(
        v.literal("valid"),
        v.literal("cancelled")
       ),
       paymentIntentAt:v.optional(v.string()),
       amount:v.optional(v.number()),
         buyerName: v.string(),
  buyerEmail: v.string(),
  buyerPhone: v.string(),
  buyerAddress: v.string(),
  quantity:v.number(),
  resalePrice:v.optional(v.number())


    })
    .index('by_event',["eventId"])
    .index('by_userId',["userId"])
    .index('by_user_event',["eventId" ,'userId'])


})