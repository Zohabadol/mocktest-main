import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { Range } from "react-range";

const CountdownSlider = ({ duration }) => {
  // console.log("=================", duration);
  const [timeLeft, setTimeLeft] = useState(0); // Time left for countdown
  const [sliderValue, setSliderValue] = useState([0]);
  const router=useRouter()
  const {id}=router.query
  const [exam_id,setExam_id]=useState()
  //  useEffect(()=>{
  //   if (typeof window !== "undefined") {
  //     const storedValue = localStorage?.getItem(`running-time`);
  //     if (storedValue) {
  //       setTimeLeft(JSON.parse(storedValue));
  //     }
  //   }else{
  //     setTimeLeft(duration)
  //   }
  //  },[duration])

  useEffect(() => {
    // Set interval to update the countdown and slider
    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(interval); // Stop interval when time runs out
          return 0;
        }
       if(id){
        localStorage.setItem(`running-time_${id}`, prevTime - 1);
       }
        return prevTime - 1;
      });
    }, 1000); // 1 second interval

    return () => clearInterval(interval); // Clean up the interval on unmount
  }, []);

  useEffect(() => {
    // Calculate slider position based on remaining time
    const sliderPosition = (1 - timeLeft / duration) * 100;
    setSliderValue([sliderPosition]);
  }, [timeLeft, duration]);
  // useEffect(() => {
  //   const navEntries = performance.getEntriesByType("navigation");
  //   if (navEntries[0] && navEntries[0].type === "reload") {
  //     const value = localStorage.getItem("running-time");
  //     setTimeLeft(parseInt(value));
  //   }
  // }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
     
      const storedValue = localStorage?.getItem(`running-time_${id}`);
      if (storedValue) {
        setTimeLeft(JSON.parse(storedValue));
      } else {
        setTimeLeft(duration);
      }
    } else {
      setTimeLeft(duration);
    } 
  }, [duration]);
  return (
    <div className="flex flex-col z-0 items-center max-w-md p-4  mx-auto">
      {/* Countdown Time */}
      <div className="mb-4 text-xl font-semibold text-gray-800">
        Time Left: {Math.floor(timeLeft / 60)}m {timeLeft % 60}s
      </div>

      {/* Countdown Slider */}
      <div className="w-full ">
        <Range
          step={1}
          min={0}
          max={100}
          values={sliderValue}
          onChange={(values) => setSliderValue(values)}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              className="h-2 bg-gray-300 rounded-full"
              style={props.style}
            >
              {children}
            </div>
          )}
          renderThumb={({ props }) => (
            <div
              {...props}
              className="w-5 h-5 bg-primary rounded-full"
              style={props.style}
            />
          )}
        />
      </div>
    </div>
  );
};

export default CountdownSlider;
