'use client'
import { api } from '@/convex/_generated/api'
import { useUser } from '@clerk/nextjs'
import { useMutation } from 'convex/react'
import React, { useEffect } from 'react'

function ConnectClercToConvex() {
   const {user} =useUser()
   const updateUser = useMutation(api.users.updateUser)

   useEffect(()=>{
    if(!user){
        return
    }
    const syncUser = async()=>{
        try{
        await updateUser({
        userId :user.id,
        name : `${user.firstName} ${user.lastName}`,
        email:user.emailAddresses[0].emailAddress,
        role:'user'
        })
    }catch(err){
console.log(err,'syncing error...')
    }

    } 
    syncUser()
   },[user,updateUser])

  return (
    <div>
      
    </div>
  )
}

export default ConnectClercToConvex
