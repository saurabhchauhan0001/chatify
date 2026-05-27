import React, { useEffect, useRef } from 'react'
import dp from "../assets/dp.webp"

function Recivemessage({message}) {
  let scroll=useRef(null)
    useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" })
  }, [message])
  return (
    <div className='bg-[#ae0eb6] w-fit px-2 py-2 text-white rounded-tl-none rounded-2xl mt-3 '>
          {/* <img src={dp} className='h-25 w-25'/> */}
          <span ref={scroll}>{message?.message || message}</span>
        </div>
  )
}

export default Recivemessage
