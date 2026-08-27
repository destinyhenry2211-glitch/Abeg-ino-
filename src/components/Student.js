import React from "react";
import { useState, useEffect } from 'react';



const Student = () => {
  const [students, setstudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/students")
      .then((response) => response.json())
      .then((data) => {
        setstudents(data);
      })
      .catch((error) => {
        console.log("Error", error);
      });
  });

  return (
    <div>
      <h1>Students</h1>

      {students.map((students) => (
        <div key={students.id}>
        <img src={students.image} alt={students.name} width="150"/>

        <h2>{students.age}</h2>

        <p>{students.course}</p>
        </div>
      ))}
    </div>
  )
};

export default Student;
