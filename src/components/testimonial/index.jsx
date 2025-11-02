import Image from 'next/image';
import React from 'react';
import { FaStar } from 'react-icons/fa';

const TestimonialCard = ({ name, title, message, image,rating }) => {
  return (
    <div className="flex items-center relative ms-10 p-6 m-5 bg-white shadow-md rounded-lg max-w-xl min-h-[300px]">
    <div className="flex-shrink-0 absolute -left-10 top-12">
      <Image height={200} width={200}
        className="w-20 h-20 rounded-xl border-4"
        src={`${process.env.NEXT_PUBLIC_API_SERVER}/${image}`} // Replace with your image URL
        alt="Profile"
      />
    </div>
    <div className="ms-5 flex-1">
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500">{title}</p>
      <div className="flex items-center mt-2">
        {[...Array(rating)].map((_, index) => (
          <FaStar key={index} className="text-yellow-500 w-5 h-5" />
        ))}
      </div>
      <p className="mt-3 text-gray-600 italic">
        <span className="text-2xl text-gray-300 font-serif">“</span>
        {message}
        <span className="text-2xl text-gray-300 font-serif">”</span>
      </p>
    </div>
  </div>
  
  );
};

export default TestimonialCard;
