'use client'
import { Search, ServerCrash } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

function SearchBar() {
    const [query , setQuery]=useState('')
     const router = useRouter()
    const handleSearch = (e:React.FormEvent)=>{
      e.preventDefault();
      if(query.trim()){
        router.push(`/search?=${encodeURIComponent(query.trim())}`)

      }
    }
  return (
    <div className='max-w-1xl mx-auto '>
      <form action="" onSubmit={handleSearch} className=' relative'>
        
        <input type="text" placeholder='Search Event' onChange={(e)=>setQuery(e.target.value)} className='w-full px-8 py-3  border rounded-lg ' />

        <Search className='absolute left-2 top-4 w-5 h-5 -translate-0.5'/>
        <button type='submit' className='absolute right-3 top-1.5 -translate-y-0.5 bg-[#b9db95] text-white px-4 py-2 rounded-lg'>Search</button>

      </form>
    </div>
  )
}

export default SearchBar
