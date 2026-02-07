'use client'
import { Button } from '@/components/ui/button'
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from '@clerk/nextjs'
import Image from 'next/image'
import React from 'react'
import SearchBar from './SearchBar'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'

function Header() {
  const {user}= useUser()
  const userId = user?.id
  const dbUser = useQuery(api.users.getUser,userId?{userId}:'skip')
  return (
<div className='shadow-md '>
    <div className='px-8  p-4 '>
        
        <div className='flex items-center gap-6 justify-between'>
      <Image width={1000} height={1000} className='w-20 h-20' src={'/logo.png'} alt='j'/>
       <div className='w-[500] hidden sm:block'><SearchBar/></div>
      <div className='flex gap-2 '>
        <SignedIn >
            <UserButton afterSwitchSessionUrl=''/>
            { dbUser?.role ==='user'? (
             <a href="/my_ticket"className='rounded-lg px-5  cursor-pointer p-2 text-black font-bold'
             style={{backgroundColor:"#b9db95"}}>My Ticket</a>)
             
             : (<a href="/createEvent"className='rounded-lg px-5  cursor-pointer p-2 text-black font-bold'
             style={{backgroundColor:"#b9db95"}}>Create Event</a>)
             }
           
            <SignOutButton>
                <button className=' rounded-lg px-5  cursor-pointer p-2 text-black font-bold'style={{backgroundColor:"#b9db95"}}>
                    SignOut
                </button>
           
            </SignOutButton>
           
        </SignedIn>

        <SignedOut>
            <SignInButton>
                <button className='px-4  cursor-pointer p-2 rounded-lg text-black font-bold' style={{backgroundColor:'#b9db95'}}>
                    SignIn
                </button>
            </SignInButton>

            <SignInButton>
                <button className='px-4 cursor-pointer p-2 rounded-lg text-black font-bold' style={{backgroundColor:'#b9db95'}}>
                    SignUp
                </button>
            </SignInButton>



        </SignedOut>
      </div>
     
      </div>
        
      </div>
   
    </div>
  )
}

export default Header
