import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

const QuizCompletionModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;
  const router=useRouter()
  const exploreMore=()=>{
    onClose()
    localStorage.removeItem("running-time");
    router.push("/dashboard/participated")

  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="bg-white p-6 rounded-xl shadow-lg text-center w-80"
      >
       
        <div className="relative">
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
            {user?.userInfo?.profile_pic ?<Image
              height={200}
              width={200}
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${user?.userInfo?.profile_pic}`}
              alt="User"
              className="w-full h-full object-cover"
            />:<Image
            height={200}
            width={200}
            src={`/images/profile.jpg`}
            alt="User"
            className="w-full h-full object-cover"
          />}
          </div>
        </div>

        {/* Badge Section */}

        <div className="mt-10 bg-purple-500 text-white p-4 rounded-xl">
          <h2 className="text-lg font-semibold">
            {user?.userInfo?.name || "User"}
          </h2>
          <p className="text-sm">Rank</p>
          <p className="text-3xl font-bold text-primary ">
            {user?.ranking || "000"}
          </p>
          <p className="text-lg font-bold">Score :{Math.floor(user?.score)}</p>
        </div>

        {/* Message */}
        <p className="mt-4 text-gray-700 font-semibold">
          Congratulations, you've completed this quiz!
        </p>
        <p className="text-gray-500 text-sm mt-1">
          Let's keep testing your knowledge by playing more quizzes!
        </p>

        {/* Explore More Button */}
        <div className="mt-6">
        <button onClick={exploreMore}
          
          className=" bg-primary text-white py-2 px-6 rounded-full font-semibold hover:bg-orange-600 transition"
          
        >
          Explore More
        </button>
        </div>
      </motion.div>
    </div>
  );
};

export default QuizCompletionModal;
