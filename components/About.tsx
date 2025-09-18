'use client'

import React from 'react'
import {motion} from 'framer-motion'
type Props = {}

export const About = (props: Props) => {
  return (
    <motion.div
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:2}}
    
    className='h-screen flex flex-col relative text-center md:text-left md:flex-row max-w-7xl px-10 justify-center mx-auto items-center'>
        <h3 className=' absolute top-24 uppercase tracking-[20px] text-gray-500 text-2xl'>
        About
        </h3>
        <motion.img
        initial={{
            x:-200,
            opacity:0
        }}
        transition={{
            duration:1.2,
        }}
        whileInView={{
            x:0,
            opacity:1
        }}
        src="https://images.unsplash.com/photo-1757999524841-6f5efc86cbac?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className=' mb-20 md:mb-0 flex-shrink-0 w-56 h-56 rounded-full object-cover md:rounded-lg md:w-64 md:h-96 xl:w-[500px] xl:h-[600px]'
        />
        <div className='space-y-10 px-0 md:px-10'>
            <h4 className='font-semibold text-4xl'>Here is a <span className='underline decoration-[#F7AD0A]'>little</span> backgroound</h4>
            <p className='text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum quo ab temporibus consectetur magni, quas aliquid fugiat quaerat reiciendis itaque? Odio quisquam et amet eos commodi, delectus ipsam aut laborum.</p>
        </div>
        </motion.div> 
  )
}
