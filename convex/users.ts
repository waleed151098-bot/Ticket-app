import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { AArrowDown, AArrowUpIcon } from "lucide-react";

export const updateUser = mutation({
args:{
    userId:v.string(),
    name:v.string(),
    email:v.string(),
    role:v.union(v.literal('user'),v.literal('admin'))
},
handler:async (ctx,{userId,name,email})=>{
const existingUser =await ctx.db.query("users").withIndex("by_user_id",q=>q.eq('userId',userId)).first();

if(existingUser){
    await ctx.db.patch(existingUser._id,{
        userId,
        name,
        email
    })
    return existingUser._id
}
const newUser = await ctx.db.insert('users',{
    userId,
    name,
    email,
    role:"user"
})
return newUser

}
    
})


export const getUser = query({
    args:{userId:v.string()},
    handler:async(ctx,{userId})=>{
     return   await ctx.db.query('users').withIndex('by_user_id' , q=>q.eq('userId',userId)).first()
    }
})