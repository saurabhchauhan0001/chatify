import React, { useEffect, useRef } from 'react'
import dp from "../assets/dp.webp"

function Recivemessage({message}) {
  let scroll=useRef(null)
    useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" })
  }, [message])
  return (
    <div className='bg-[#ae0eb6] w-fit max-w-xs md:max-w-sm px-3 md:px-4 py-2 text-white rounded-tl-none rounded-2xl mt-3 break-words text-sm md:text-base'>
          {/* <img src={dp} className='h-25 w-25'/> */}
          <span ref={scroll}>{message?.message || message}</span>
        </div>
  )
}

export default Recivemessage
