import React from "react";
import {motion} from 'framer-motion'
type Props = {};

export const ExperienceCard = ({}: Props) => {
  return (
    <article className="flex flex-col rounded-lg items-center space-y-7 flex-shrink-0 w-[500px] md:w-[600px] xl:w-[900px] snap-center bg-[#292929] p-10 hover:opacity-100 opacity-40 cursor-pointer transition-opacity duration-200 overflow-hidden ">
      <motion.img
         initial={{y:-100,opacity:0}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:1.2}}
    viewport={{once:true}}

        className="w-32 h-32 rounded-full xl:w-[200px] xl:h-[200px] object-cover object-center"
        src="https://images.unsplash.com/photo-1657885428127-38a40be4e232?q=80&w=1162&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="logos"
      />
      <div>
        <h4 className="text-4xl font-light">CEO of Builders</h4>
        <p className="font-bold text-2xl mt-1">Zajjaj</p>
        <div className="flex space-x-2 my-2">
            <img className="h-10 w-10 rounded-full"
            src="https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png"
            alt="logos"/>
            <img className="h-10 w-10 rounded-full"
            src="https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png"
            alt="logos"/>
            <img className="h-10 w-10 rounded-full"
            src="https://static.vecteezy.com/system/resources/previews/027/127/463/non_2x/javascript-logo-javascript-icon-transparent-free-png.png"
            alt="logos"/>
        </div>
        <p>Started Work.. Ended Work ...</p>
        <ul className="list-disc space-y-4 ml-5 text-lg">
            <li>Summary Points</li>
            <li>Summary Points</li>
            <li>Summary Points</li>
            <li>Summary Points</li>
            <li>Summary Points</li>
        </ul>
      </div>
    </article>
  );
};
