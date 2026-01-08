
import React, { useEffect, useState } from 'react'
import './DynamicCircle.css'


const DynamicCircle = () => {

    const [top, setTop] = useState(0);
    const [left, setLeft] = useState(0);

    useEffect(() => {

        document.addEventListener("mousemove", (e) => {
            console.log(e.clientX,"/", e.clientY);
            // setTop(e.clientY - 50);
            // setLeft(e.clientX - 50);
            setTop(e.clientY-50);
            setLeft(e.clientX-50);
        });

        return () => document.removeEventListener("mousemove", () => {});

    },[])

  return (
    <div style={{ top, left }} className='circle'></div>
  )
}

export default DynamicCircle