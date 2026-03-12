"use client"

import { useState, useEffect } from "react"

type Props = {
  setSearch: (value: string) => void
}

export default function SearchBar({ setSearch }: Props) {

  const [value,setValue] = useState("")

  useEffect(()=>{

    const timer = setTimeout(()=>{
      setSearch(value)
    },500)

    return ()=>clearTimeout(timer)

  },[value,setSearch])

  return(

    <input
      type="text"
      placeholder="Search patient..."
      value={value}
      onChange={(e)=>setValue(e.target.value)}
      className="border p-3 rounded w-full max-w-md"
    />

  )

}