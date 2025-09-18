"use client"
import React from "react";
import { SocialIcon } from "react-social-icons";
import { motion } from "framer-motion";



type Props = {};

export const Header = ({}: Props) => {
  return (
    <header className="sticky flex top-0 p-5 items-start justify-between max-w-7xl mx-auto">
      <motion.div 
      initial={{
          x:-500,
          opacity:0,
          scale:0.5,

      }}
      animate={{
        x:0,
        opacity:1,
        scale:1
      }}
      transition={{
        duration:1.5
      }}
      className="flex flx-row items-center">
        {/* social Icons */}
        <SocialIcon
          url="https://www.youtube.com"
          bgColor="transparent"
          fgColor="gray"
        />
         <SocialIcon
          url="https://www.youtube.com"
          bgColor="transparent"
          fgColor="gray"
        />
         <SocialIcon
          url="https://www.youtube.com"
          bgColor="transparent"
          fgColor="gray"
        />
      </motion.div>
      <motion.div 
       initial={{
          x:500,
          opacity:0,
          scale:0.5,

      }}
      animate={{
        x:0,
        opacity:1,
        scale:1
      }}
        transition={{
        duration:1.5
      }}
      className="flex flex-row items-center cursor-pointer">
         <SocialIcon
         className="cursor-pointer"
          network="email"
          bgColor="transparent"
          fgColor="gray"
        />
        <p className="upper-case hidden md:inline-flex text-sm text-gray-400">Get in Touch</p>
      </motion.div>
    </header>
  );
};
