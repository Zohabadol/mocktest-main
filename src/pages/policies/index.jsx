import React from 'react';
import { FaShieldAlt, FaFileContract, FaUndo, FaBookOpen } from 'react-icons/fa';

const Policies = () => {
  return (
    <section className="container-custom pt-24 pb-10 px-5 md:px-10 lg:px-20">
      <h1 className="text-3xl font-bold pb-8 text-center text-gray-800 border-b-2 border-gray-300">
        আমাদের নীতিমালা
      </h1>

      {/* Privacy Policy */}
      <div className="mb-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold pb-3 flex items-center">
          <FaShieldAlt className="mr-2 text-blue-600" /> গোপনীয়তা নীতি
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          MockTestBD.com ব্যবহারকারীদের ব্যক্তিগত তথ্য সংরক্ষণ ও নিরাপত্তার প্রতি অঙ্গীকারবদ্ধ। আমরা কোনো ব্যক্তিগত তথ্য
          তৃতীয় পক্ষের সাথে ভাগ করি না। আপনার তথ্য সুরক্ষার জন্য উন্নত এনক্রিপশন ও নিরাপত্তা ব্যবস্থা ব্যবহার করা হয়।
        </p>
      </div>

      {/* Terms of Service */}
      <div className="mb-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold pb-3 flex items-center">
          <FaFileContract className="mr-2 text-green-600" /> পরিষেবার শর্তাবলী
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          আমাদের প্ল্যাটফর্ম ব্যবহারের সময় ব্যবহারকারীদের অবশ্যই সকল নিয়ম ও শর্তাবলী মেনে চলতে হবে। অসদাচরণ, প্রতারণামূলক কার্যক্রম
          বা নীতিমালা লঙ্ঘনের জন্য অ্যাকাউন্ট বাতিল করা হতে পারে। প্ল্যাটফর্মের সর্বোত্তম ব্যবহার নিশ্চিত করতে আমরা নিয়মিত
          আপডেট প্রদান করি।
        </p>
      </div>

      {/* Refund Policy */}
      <div className="mb-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold pb-3 flex items-center">
          <FaUndo className="mr-2 text-red-600" /> রিফান্ড নীতি
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          আমাদের সকল পেইড সাবস্ক্রিপশন ও কুইজ প্যাকেজ নন-রিফান্ডেবল। তবে, যদি কোনো কারিগরি সমস্যার কারণে ব্যবহারকারীর সমস্যা হয়,
          তাহলে বিশেষ বিবেচনায় সাপোর্ট টিমের সাথে যোগাযোগ করে সমাধান চাওয়া যেতে পারে।
        </p>
      </div>

      {/* Content Usage Policy */}
      <div className="mb-10 p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold pb-3 flex items-center">
          <FaBookOpen className="mr-2 text-purple-600" /> কনটেন্ট ব্যবহারের নীতি
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          MockTestBD.com-এ প্রকাশিত সকল কন্টেন্ট কপিরাইট সুরক্ষিত। অনুমতি ব্যতীত কোনো উপাদান পুনরুৎপাদন, বিতরণ বা অন্য কোনো উদ্দেশ্যে
          ব্যবহার করা যাবে না। আমাদের প্ল্যাটফর্মের উপকরণ শুধুমাত্র ব্যক্তিগত এবং শিক্ষামূলক উদ্দেশ্যে ব্যবহার করা উচিত।
        </p>
      </div>
    </section>
  );
};

export default Policies;