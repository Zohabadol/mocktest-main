import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CountUp = ({ end, startCounting }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return; // Do not start counting until triggered

    const duration = 2; // seconds
    const stepTime = Math.abs(Math.floor((duration * 1000) / end));
    let start = 0;

    const counter = setInterval(() => {
      if (start < end) {
        start += 1;
        setCount(start);
      } else {
        clearInterval(counter);
      }
    }, stepTime);

    return () => clearInterval(counter); // Cleanup interval on component unmount
  }, [end, startCounting]); // Add startCounting to dependency array

  return (
    <p
     
      className="text-2xl md:text-[40px] pb-3 font-extrabold leading-8 md:leading-10"
    >
      {count}+
    </p>
  );
};

export default CountUp;