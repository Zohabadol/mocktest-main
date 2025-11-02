import { PrimaryButton } from "@/components/button";
import Image from "next/image";
import { FaCheckCircle, FaRegClock } from "react-icons/fa";
import { LuCircleCheckBig } from "react-icons/lu";
import { FiChevronDown } from "react-icons/fi";
import { CiBasketball } from "react-icons/ci";
import { useCallback, useEffect, useState } from "react";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { motion } from "framer-motion";
import TestimonialCard from "@/components/testimonial";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; // Import Navigation from 'swiper/modules'
import { publicRequest } from "@/config/axios.config";
import {  useRouter } from "next/router";
import { CartSkeleton } from "@/components/skeleton";
import { useForm } from "react-hook-form";
import { networkErrorHandeller } from "@/utils/helpers";
import { Toastify } from "@/components/toastify";

export default function Home() {
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null); // For modal
  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const {
 register,
    handleSubmit,
    reset, // <-- Added reset function
    formState: { errors },
  } = useForm(); 
 
   const [subLoading,setSubLoading]=useState()
  const onSubmit = async(data) => {
    console.log("Form Data:", data);
    try {
      setSubLoading(true);
      const res = await publicRequest.post('subscribe', data);

      if (res.status === 200) {
        // console.log(res?.data?.message);
        Toastify.Success(res?.data?.message);
        reset();
      }
    } catch (error) {
      // Toastify.Error("Failed to send message");
      networkErrorHandeller(error)
    } finally {
      setSubLoading(false);
    }
   
  };
  const faqs = [
   
    {
      question: "আপনার সাইটে কী ধরনের পরীক্ষাগুলো পাওয়া যাবে?",
      answer:
        "আমাদের সাইটে বিভিন্ন প্রতিযোগিতামূলক পরীক্ষা, অ্যাডমিশন টেস্ট এবং দক্ষতা যাচাই পরীক্ষার ব্যবস্থা রয়েছে।",
    },
    {
      question: "একটি পরীক্ষার সময়সীমা কত?",
      answer: "প্রতিটি পরীক্ষার সময়সীমা ভিন্ন, তবে সাধারণত ৩০-৬০ মিনিট হয়।",
    },
    {
      question: "আমি কি পরীক্ষার ফলাফল সাথে সাথে পেতে পারবো?",
      answer: "হ্যাঁ, পরীক্ষা শেষ করার সাথে সাথেই ফলাফল দেখতে পারবেন।",
    },
    {
      question: "আপনারা কি আন্তর্জাতিক পরীক্ষার ব্যবস্থা করেন?",
      answer:
        "আমরা বিভিন্ন আন্তর্জাতিক মানের পরীক্ষার আয়োজন করি, যেমন IELTS, GRE, SAT ইত্যাদি।",
    },
  ];
  
  const [loading, setLoading] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [exam, setExam] = useState([]);
  console.log((exam))
  const fetchExam = useCallback(async () => {
    setLoading(true);
    try {
      const res = await publicRequest.get("exam");
      if (res?.status == 200) {
        setLoading(false);
        setExam(res?.data?.data);
      }
    } catch (error) {}
  });

  const fetchtestimonial = useCallback(async () => {
    try {
      const res = await publicRequest.get("user/testimonial");
      if (res?.status == 200) {
        setTestimonials(res?.data?.data);
      }
    } catch (error) {}
  });
  useEffect(() => {
    fetchExam();
    fetchtestimonial();
  }, []);

  const router = useRouter();

  const handleExamClick = (exam) => {
    setSelectedExam(exam);
  };

  const handleCloseModal = () => {
    setSelectedExam(null);
  };

  const handleStartExam = () => {
    if (selectedExam) {
      router.push(`/exam-page/${selectedExam?.exam_id}`);
    }
  };
  return (
    <main className="mt-20">
      <section className="relative bg-center transform bg-cover  object-cover bg-no-repeat bg-fixed bg-[url('/images/hero_part1.png')] flex md:flex-row-reverse flex-col gap-10 md:h-screen mx-auto justify-between items-center py-10 before:content-[''] before:absolute before:inset-0 before:bg-black before:bg-opacity-30">
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="relative z-10"
  >
    {/* <Image
      src={"/images/hero.png"}
      height={400}
      width={400}
      alt=""
      className="w-full"
    /> */}
  </motion.div>
  
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="relative z-10 container-custom"
  >
    <h1 className="text-xl md:text-5xl text-white font-bold">
      আপনার পরীক্ষার প্রস্তুতি এখন আরও সহজ!
    </h1>
    <p className="md:text-xl text-white font-medium py-5">
    মেধা বাড়ান, আত্মবিশ্বাস গড়ুন— স্মার্ট এক্সাম প্রিপারেশনের জন্য বেছে নিন MockTestbd.com!
    </p>
    <PrimaryButton name={"শুরু করুন"} link="/exam" />

  </motion.div>
</section>

<section className="bg-slate-100 md:pt-10">
  <div className="container-custom py-10">
    <h1 className="text-center text-3xl font-bold ">চলমান পরীক্ষা</h1>
    <p className="text-sm text-center py-5">
      আপনার কাঙ্ক্ষিত পরীক্ষায় অংশগ্রহণ করুন এবং নিজেকে মূল্যায়ন করুন।
    </p>

    <Swiper
      className="w-full mx-auto"
      spaceBetween={40}
      autoplay={{
        delay: 1000,
        disableOnInteraction: false,
      }}
      loop={true}
      speed={1000} 
      modules={[Autoplay]} 
      breakpoints={{
        640: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 3, 
        },
        1024: {
          slidesPerView: 5, 
        },
      }}
    >
      {loading ? (
     
        <div className="flex justify-between">
          {[1, 2, 3, 4, 5].map((item, i) => (
            <SwiperSlide key={i}>
              <div className="p-4 bg-white border rounded-lg shadow-sm">
                <CartSkeleton />
              </div>
            </SwiperSlide>
          ))}
        </div>
      ) : (
    
        exam?.map((data, index) => (
          <SwiperSlide key={index}>
            <div className="p-4 bg-white border rounded-lg shadow-sm cursor-pointer">
              <div onClick={() => handleExamClick(data)}>
                <Image
                  height={200}
                  width={200}
                  src={`${process.env.NEXT_PUBLIC_API_SERVER}${data?.thumbnail}`}
                  alt={` ${data?.exam_name}`}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold text-lg text-gray-800">
                  {data?.exam_name}
                </h3>
                <p className="text-gray-600 mt-2">
                  সময়সীমা: {data?.duration} মিনিট
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))
      )}
    </Swiper>
  </div>
</section>


      {/* About Seciton */}
      <section id="about">
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="bg-slate-100 pt-10 pb-6"
  >
    <h1 className="text-center text-3xl font-bold">আমাদের সম্পর্কে</h1>
    <p className="text-sm text-center py-10">
      আমাদের অনলাইন কুইজ প্ল্যাটফর্ম শিক্ষার্থীদের জন্য একটি আধুনিক ও কার্যকরী সমাধান।
    </p>
    <div
      
      className="flex justify-between items-start gap-10 container-custom mx-auto flex-col md:flex-row"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-start md:w-1/2"
      >
        <p className="text-sm">
          আমাদের লক্ষ্য হলো শিক্ষার্থীদের জন্য একটি সহজ, কার্যকর এবং ইন্টারেক্টিভ অনলাইন পরীক্ষার
          ব্যবস্থা তৈরি করা, যা তাদের দক্ষতা বৃদ্ধিতে সহায়তা করবে।
        </p>
        <p className="text-sm flex justify-start pt-4 items-center gap-1">
          <LuCircleCheckBig className="text-primary" /> সময়মতো ও নির্ভুল ফলাফল প্রদান।
        </p>
        <p className="text-sm flex justify-start pt-4 items-center gap-1">
          <LuCircleCheckBig className="text-primary" /> একাধিক বিষয়ের উপর কুইজের সুবিধা।
        </p>
        <p className="text-sm flex justify-start pt-4 items-center gap-1">
          <LuCircleCheckBig className="text-primary" /> ব্যবহারকারী-বান্ধব ও মোবাইল-ফ্রেন্ডলি ইন্টারফেস।
        </p>
      </motion.div>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-start md:w-1/2"
      >
        <p className="text-sm pb-5">
          আমাদের কুইজ প্ল্যাটফর্ম শিক্ষার্থীদের সঠিক সময়ে প্রস্তুতি নিতে সাহায্য করে। এটি একাডেমিক ও প্রতিযোগিতামূলক
          পরীক্ষার জন্য উপযোগী, যেখানে মুহূর্তের মধ্যে ফলাফল পাওয়ার সুবিধা রয়েছে।
        </p>
        <PrimaryButton link='/about' name="আরও জানুন" />
      </motion.div>
    </div>
  </motion.div>
</section>

      {/* Feature Seciton */}
      <section id="services" className="pt-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="container-custom "
        >
          <h1 className="text-center text-3xl font-bold py-10 ">সুবিধা</h1>
          <p className="text-sm text-center pb-10">
  আমাদের স্মার্ট পরীক্ষার প্ল্যাটফর্ম আপনাকে দ্রুত, নির্ভুল ও কার্যকর প্রস্তুতির সুযোগ করে দেবে।
</p>
          <div className="flex flex-col lg:flex-row justify-between ">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:w-1/2 mb-8 lg:mb-0"
            >
              <Image
                src="/images/features.png"
                alt="Illustration showing a user interface concept"
                width={400}
                height={400}
                className="md:w-3/4"
              />
            </motion.div>
            <motion.div
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.5 }}
  className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:w-1/2"
>
  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">স্মার্ট অনলাইন পরীক্ষার ব্যবস্থা</h3>
      <p>আমাদের কুইজ প্ল্যাটফর্মে যেকোনো সময়, যেকোনো স্থান থেকে পরীক্ষা দিন।</p>
    </div>
  </div>

  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">বিভিন্ন বিষয়ের কুইজ</h3>
      <p>একাডেমিক, প্রতিযোগিতামূলক পরীক্ষা ও দক্ষতা উন্নয়নমূলক কুইজের সমৃদ্ধ সংগ্রহ।</p>
    </div>
  </div>

  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">সময়সীমার ভিত্তিতে পরীক্ষা</h3>
      <p>প্রতিটি পরীক্ষায় নির্দিষ্ট সময়সীমা থাকায় প্রস্তুতি হবে আরও কার্যকর।</p>
    </div>
  </div>

  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">তাৎক্ষণিক ফলাফল</h3>
      <p>পরীক্ষা শেষ হওয়ার সঙ্গে সঙ্গেই ফলাফল ও বিশ্লেষণ পান।</p>
    </div>
  </div>

  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">প্রস্তুতির অগ্রগতি অনুসরণ</h3>
      <p>আপনার পরীক্ষার পারফরম্যান্স বিশ্লেষণ করুন এবং উন্নতি করুন।</p>
    </div>
  </div>

  <div className="flex items-start gap-2">
    <div>
      <CiBasketball className="h-16 w-16 text-primary" />
    </div>
    <div className="text-start">
      <h3 className="text-xl font-semibold">মোবাইল ফ্রেন্ডলি ইন্টারফেস</h3>
      <p>মোবাইল বা ডেস্কটপ, যেকোনো ডিভাইসে সহজেই ব্যবহারযোগ্য।</p>
    </div>
  </div>
</motion.div>

          </div>
        </motion.div>
        <div className="container-custom mx-auto px-6 py-12 lg:flex lg:items-center lg:gap-12">
          {/* Left: Illustration */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2 mb-8 lg:mb-0"
          >
            <Image
              src="/images/features4.png"
              alt="Illustration showing a user interface concept"
              width={400}
              height={400}
              className="md:w-3/5"
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold text-gray-800">
            সহজ ও ইন্টারেক্টিভ পরীক্ষা ব্যবস্থা
            </h2>
            <p className="mt-4 text-gray-600">
            আপনার প্রস্তুতি এখন আরও সহজ! আমাদের প্ল্যাটফর্মে যেকোনো সময় অনলাইন পরীক্ষায় অংশ নিন।
            </p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                সহজ MCQ ভিত্তিক পরীক্ষা
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                ইউজার-ফ্রেন্ডলি ইন্টারফেস
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                রিয়েল-টাইম উত্তর বিশ্লেষণ
              </li>
            </ul>
          </motion.div>
        </div>
        <div className="container-custom mx-auto px-6 py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          {/* Right: Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold text-gray-800">
            নির্দিষ্ট সময়ের মধ্যেই এক্সাম সম্পন্ন করুন
            </h2>
            <p className="py-4 font-italic">
            পরীক্ষার সময় এখন সঠিকভাবে ব্যবহার করুন! আমাদের টাইমার-সাপোর্টেড কুইজ আপনাকে নির্দিষ্ট সময়ের মধ্যে পরীক্ষার অভিজ্ঞতা দেবে।
            </p>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                টাইমার অনুযায়ী এক্সাম সম্পন্ন করুন
              </li>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                সময় শেষ হলে স্বয়ংক্রিয়ভাবে জমা হবে
              </li>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                সময় ব্যবস্থাপনা দক্ষতা বাড়ান
              </li>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2 mb-8 lg:mb-0"
          >
            <Image
              src="/images/features2.png"
              alt="Illustration showing a user interface concept"
              width={400}
              height={400}
              className="md:w-3/4"
            />
          </motion.div>
        </div>
        <div className="container-custom mx-auto px-6 py-12 lg:flex lg:items-center lg:gap-12">
          {/* Left: Illustration */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2 mb-8 lg:mb-0"
          >
            <Image
              src="/images/features3.png"
              alt="Illustration showing a user interface concept"
              width={400}
              height={400}
              className="md:w-2/4"
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold text-gray-800">
            রিয়েল-টাইম রেজাল্ট ও বিশ্লেষণ
            </h2>
            <p className="mt-4 text-gray-600">
            পরীক্ষা শেষ হওয়ার সঙ্গে সঙ্গেই ফলাফল হাতে পান!
            </p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                রিয়েল-টাইম স্কোর বিশ্লেষণ
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                সঠিক ও ভুল উত্তর চেক করার সুযোগ
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                অগ্রগতি ট্র্যাক করুন ও দুর্বলতা চিহ্নিত করুন
              </li>
            </ul>
          </motion.div>
        </div>
        <div className="container-custom mx-auto  px-6 py-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          {/* Right: Content */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2"
          >
            <h2 className="text-3xl font-bold text-gray-800">
            লিডারবোর্ড ও প্রতিযোগিতামূলক পরীক্ষা
            </h2>
            <p className="py-4 font-italic">
            অন্যদের সাথে প্রতিযোগিতা করুন, নিজের অবস্থান যাচাই করুন!
            </p>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                লিডারবোর্ডে নিজের স্কোর দেখুন
              </li>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                বন্ধুদের সাথে প্রতিযোগিতা করুন
              </li>
            <li className="flex items-start">
                <FaCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-1" />
                সেরা স্কোর করে জিতুন বিশেষ পুরস্কার
              </li>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/2 mb-8 lg:mb-0"
          >
            <Image
              src="/images/features4.png"
              alt="Illustration showing a user interface concept"
              width={400}
              height={400}
              className="md:w-2/4"
            />
          </motion.div>
        </div>
      </section>
      {/* testimonial Section */}
      <section id="reviews" className="bg-slate-100 pt-10">
  <div className="container-custom pb-6">
    <h1 className="text-center text-3xl font-bold">পর্যালোচনা (Testimonials)</h1>
    <p className="text-sm text-center py-10">
      আমাদের সম্মানিত ব্যবহারকারীদের মূল্যবান মতামত জানুন।
    </p>

    <Swiper
      className="w-full mx-auto"
      spaceBetween={20}
      autoplay={{
        delay: 1000,
        disableOnInteraction: false,
      }}
      loop={true}
      speed={3000}
      modules={[Autoplay]}
      breakpoints={{
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
      }}
    >
      {loading ? (
        // স্কেলেটন লোডার যখন ডাটা লোড হচ্ছে
        <div className="flex justify-between">
          {[1, 2, 3, 4].map((_, i) => (
            <SwiperSlide key={i}>
              <div className="p-4 bg-white border rounded-lg shadow-sm">
                <CartSkeleton />
              </div>
            </SwiperSlide>
          ))}
        </div>
      ) : (
        // আসল টেস্টিমোনিয়াল ডাটা রেন্ডার
        testimonials.map((data, index) => (
          <SwiperSlide key={index}>
            <TestimonialCard
              name={data?.name}
              message={data?.comment}
              title={data?.designation}
              image={data?.pic}
              rating={data?.rating}
            />
          </SwiperSlide>
        ))
      )}
    </Swiper>
  </div>
</section>

      {/* Frequently Ask Question */}
      <section id="faq" className="bg-slate-100 md:pt-10">
  <div className="w-full md:w-2/3 lg:w-3/4 mx-auto p-4 md:p-5 space-y-4 font-poppins">
    <h1 className="text-center text-3xl font-bold ">সচরাচর জিজ্ঞাসিত প্রশ্ন</h1>
    <p className="text-sm text-center pb-10">
      আপনার যে কোনো প্রশ্নের উত্তর এখানে খুঁজে নিন
    </p>
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-5"
    >
      {faqs.map((faq, index) => (
        <div
          onClick={() => toggleAnswer(index)}
          key={index}
          className={`transition-all duration-1000 ${
            openIndex === index
              ? "bg-primary text-white"
              : "bg-slate-50 text-[#666666]"
          }`}
        >
          <div
            className={`${
              openIndex === index
                ? "bg-primary text-white"
                : "bg-slate-50 text-[#666666]"
            } flex justify-between items-center cursor-pointer py-3 px-4 md:px-6 transition-all duration-1000`}
          >
            <h3 className="font-semibold text-sm flex items-center gap-2 text-justify sm:text-base px-2 sm:px-4 flex-grow">
              <span className="text-base sm:text-lg font-extrabold">
                <FaRegCircleQuestion />
              </span>{" "}
              {faq.question}
            </h3>
            <FiChevronDown
              className={`transition-transform h-6 w-6 sm:h-7 sm:w-7 duration-1000 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </div>
          <div
            className={`overflow-hidden transition-max-height duration-1000 ${
              openIndex === index ? "max-h-40" : "max-h-0"
            }`}
          >
            <p className="px-4 md:px-10 text-white text-justify text-base font-normal py-2">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </motion.div>
  </div>
</section>
<section className="bg-slate-100">
  <div className="container-custom pt-10">
    <h1 className="text-center text-3xl font-bold pt-10">আমাদের নিউজলেটারে যোগ দিন</h1>
    <p className="text-sm text-center pt-5">
      আমাদের নিউজলেটারে সাবস্ক্রাইব করুন এবং আমাদের সর্বশেষ পণ্য ও পরিষেবার আপডেট পান!
    </p>
    <form onSubmit={handleSubmit(onSubmit)} className="flex justify-center">
      <div className="relative flex justify-center my-10 w-full md:w-1/2">
        <input
          {...register("email", {
            required: "ইমেইল অবশ্যই দিতে হবে",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "সঠিক ইমেইল প্রদান করুন",
            },
          })}
          className="rounded-full outline-none text-sm px-5 w-full py-3 border"
          type="email"
          placeholder="আপনার ইমেইল লিখুন"
        />
        {errors.email && <p className="text-red-500 py-3  px-5 text-sm absolute top-full left-0">{errors.email.message}</p>}

        <button
          type="submit"
          className="bg-primary rounded-full text-sm py-3 px-5 text-white absolute right-0 hover:text-slate-200"
        >
          সাবস্ক্রাইব করুন
        </button>
      </div>
    </form>
  </div>
</section>

{selectedExam && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <div className="bg-white p-5 rounded-lg shadow-lg max-w-72 gap-2 m-5 text-center">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        পরীক্ষা শুরু করবেন: {selectedExam?.exam_name}?
      </h2>
      <p className="text-gray-600 mb-6">
        আপনি কি নিশ্চিত যে এখনই এই পরীক্ষা দিতে চান?
      </p>

      <div className="flex justify-between">
        <button
          className="bg-red-500 text-white px-4 py-2 text-nowrap rounded hover:bg-red-600"
          onClick={handleCloseModal}
        >
          বাতিল করুন
        </button>
        <button
          className="bg-primary text-white text-nowrap px-4 py-2 rounded hover:bg-blue-600"
          onClick={handleStartExam}
        >
           শুরু করুন
        </button>
      </div>
    </div>
  </div>
)}

    </main>
  );
}
