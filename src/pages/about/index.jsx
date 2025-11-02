import React from 'react';
import { motion } from "framer-motion";
import { LuCircleCheckBig } from 'react-icons/lu';
import { PrimaryButton } from '@/components/button';

const AboutUs = () => {
  return (
    <section className='container-custom px-5 md:px-10 lg:px-20 py-24'>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="pb-10"
      >
        <h1 className="text-cen text-4xl font-bold mb-4 border-l-4 border-primary pl-3">আমাদের সম্পর্কে</h1>
        <p className="text-sm text-left max-w-3xl">
          <strong>MockTestBD.com</strong> একটি আধুনিক ও কার্যকর <strong>অনলাইন কুইজ প্ল্যাটফর্ম</strong>, যা শিক্ষার্থীদের সর্বোচ্চ প্রস্তুতি নিশ্চিত করতে ডিজাইন করা হয়েছে। এটি শিক্ষার্থীদের আত্মবিশ্বাস বাড়াতে এবং পরীক্ষায় সাফল্য অর্জন করতে সহায়তা করে।
        </p>
      </motion.div>

      {/* First Section: Mission & Features */}
      <div className="flex flex-col md:flex-row gap-12">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="md:w-1/2"
        >
          <h2 className="text-xl font-semibold border-l-4 border-primary pl-3 mb-4">আমাদের লক্ষ্য ও বৈশিষ্ট্য</h2>
          <p className="text-sm mb-4">
            আমাদের লক্ষ্য হলো শিক্ষার্থীদের জন্য <strong>একটি সহজ, কার্যকর এবং ইন্টারেক্টিভ অনলাইন পরীক্ষার</strong> ব্যবস্থা তৈরি করা, যা তাদের দক্ষতা বৃদ্ধিতে সহায়তা করবে।
          </p>
          <ul className="text-sm space-y-3">
            <li className="flex items-center gap-2"><LuCircleCheckBig className="text-primary" /> সময়মতো ও নির্ভুল ফলাফল প্রদান।</li>
            <li className="flex items-center gap-2"><LuCircleCheckBig className="text-primary" /> একাধিক বিষয়ের উপর কুইজের সুবিধা।</li>
            <li className="flex items-center gap-2"><LuCircleCheckBig className="text-primary" /> প্রতিযোগিতামূলক পরীক্ষার জন্য প্রস্তুতি।</li>
            <li className="flex items-center gap-2"><LuCircleCheckBig className="text-primary" /> লাইভ কুইজ সিস্টেম এবং ইনস্ট্যান্ট রেজাল্ট।</li>
          </ul>
        </motion.div>
      </div>

      {/* Second Section: Our Uniqueness */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-16"
      >
        <h2 className="text-xl font-semibold border-l-4 border-primary pl-3 mb-4">🔹 আমাদের বিশেষত্ব 🔹</h2>
        <p className="text-sm max-w-3xl">
          আমাদের অনলাইন কুইজ প্ল্যাটফর্ম অন্যান্য প্ল্যাটফর্মের তুলনায় অনেক বেশি ইন্টারেক্টিভ এবং কার্যকরী।
        </p>
        <ul className="text-sm space-y-3 mt-4">
          <li className="flex items-center gap-2">✅ কাস্টমাইজড <strong>প্রশ্ন সেটিংস</strong> (ব্যবহারকারীরা নির্দিষ্ট বিষয়ের উপর ফোকাস করতে পারবেন)।</li>
          <li className="flex items-center gap-2">✅ <strong>লাইভ কুইজ প্রতিযোগিতা</strong>, যেখানে শিক্ষার্থীরা অন্যদের সাথে রিয়েল-টাইম কুইজ খেলতে পারে।</li>
          <li className="flex items-center gap-2">✅ <strong>AI ভিত্তিক বিশ্লেষণ সিস্টেম</strong>, যা শিক্ষার্থীদের পারফরম্যান্স ট্র্যাকিংয়ের সুবিধা দেয়।</li>
          <li className="flex items-center gap-2">✅ <strong>গবেষণা ও উন্নয়নের জন্য কুইজ ব্যাংক</strong>, যেখানে শিক্ষার্থীরা তাদের নিজের কুইজ তৈরি করতে পারে।</li>
        </ul>
      </motion.div>

      {/* Third Section: Our Future Goals */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-16"
      >
        <h2 className="text-xl font-semibold border-l-4 border-primary pl-3 mb-4">🚀 আমাদের ভবিষ্যৎ পরিকল্পনা 🚀</h2>
        <p className="text-sm max-w-3xl">
          <strong>MockTestBD.com</strong> সব সময় নতুন এবং অত্যাধুনিক প্রযুক্তি ব্যবহার করে শিক্ষার্থীদের শেখার অভিজ্ঞতা উন্নত করতে কাজ করছে।
        </p>
        <ul className="text-sm space-y-3 mt-4">
          <li className="flex items-center gap-2">🔸 <strong>মোবাইল অ্যাপ ডেভেলপমেন্ট</strong> - যাতে শিক্ষার্থীরা আরও সহজে কুইজ দিতে পারে।</li>
          <li className="flex items-center gap-2">🔸 <strong>গামিফিকেশন সিস্টেম</strong> - পয়েন্ট, ব্যাজ এবং র‌্যাঙ্কিং ফিচার যুক্ত করা হবে।</li>
          <li className="flex items-center gap-2">🔸 <strong>বিশ্বব্যাপী প্রতিযোগিতা</strong> - শিক্ষার্থীরা আন্তর্জাতিকভাবে অংশ নিতে পারবে।</li>
          <li className="flex items-center gap-2">🔸 <strong>লাইভ ক্লাস ও অনলাইন টিচিং ইন্টিগ্রেশন</strong> - শিক্ষকদের জন্য লাইভ ক্লাস অপশন থাকবে।</li>
        </ul>
      </motion.div>
    </section>
  );
};

export default AboutUs;