import React from 'react'
import './hero.css'
import { useState, useEffect } from 'react';

const Hero = () => {
  const titlee = "This is my webstite";
  const [name, setName] = useState("serome");

  useEffect(() => {
    console.log("we just changed a name")
  },[])


  return (
    <div>
      <h1> {titlee} </h1>
      <h2>This is the hero section</h2>
      <h2>{name}</h2>
      <p>this is the hero</p>

      <button onClick={() => setName("John")}>Change the name</button>
    </div>
  ) 
}

export default Hero
