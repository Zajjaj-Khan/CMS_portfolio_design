"use client";
import React from "react";
import Image from "next/image";

import { Cursor, useTypewriter } from "react-simple-typewriter";
import { BackgroundCircles } from "./BackgroundCircles";
import Link from "next/link";
type Props = {};

export const Hero = ({}: Props) => {
  const [text, helper] = useTypewriter({
    words: ["Hi,The name is Zajjaj", "I love to Code"],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <div className="h-screen flex flex-col  items-center justify-center text-center overflow-hidden ">
      <BackgroundCircles />
      <Image
        src="https://images.unsplash.com/photo-1757481812162-1f026f626c83?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        width={120}
        height={50}
        alt="Picture of the author"
        className="rounded-full h-32"
      />
      <div>
        <h2 className="text-sm uppercase text-gray-500 py-2 tracking-[15px]">Software Enginer</h2>
      <h1 className="text-5xl lg:text-6xl font-semibold px-10">
        <span>{text}</span>
        <Cursor cursorColor="#F7AD0A" />
      </h1>
    </div>
    <div className="z-50 pt-5">
    <Link  href='#about'>
    <button  className="heroButton">About</button>
    </Link>
    <Link href='#experience'>
    <button  className="heroButton">Experience</button>
    </Link>
      <Link href='#skills'>
    <button  className="heroButton" >Skills</button>
    </Link>
      <Link href='#projects'>
    <button  className="heroButton" >Projects

    </button>
    </Link>
    </div>
    </div>
  );
};
