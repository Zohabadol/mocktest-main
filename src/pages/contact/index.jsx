import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoCallOutline, IoLocationOutline } from "react-icons/io5";
import { CgMail } from "react-icons/cg";
import { FaRegClock } from "react-icons/fa";
import { TextAreaInput, TextInput } from "@/components/input";
import { useForm } from "react-hook-form";
import { publicRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import { Toastify } from "@/components/toastify";
import Spinner from "@/components/spinner";
const Contact = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    console.log(data);
    try {
      setLoading(true);
      const res = await publicRequest.post("contact", data);

      if (res.status === 200) {
        Toastify.Success(res?.data?.message);

        reset();
      }
    } catch (error) {
      networkErrorHandeller("error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contacts" className="container-custom pt-24 pb-5">
      <h1 className="text-center text-3xl font-bold ">যোগাযোগ করুন</h1>
      <p className="text-sm text-center pt-5">
        আপনার যেকোনো প্রশ্ন বা তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন।
      </p>
      <div className="flex flex-col lg:flex-row pt-10 gap-5">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          <div className="bg-slate-100 p-8">
            <IoLocationOutline className="text-primary text-5xl" />
            <h1 className="font-bold text-xl py-5">ঠিকানা</h1>
            <p>১৩-বি/৩বি, ব্লক-বি, বাবর রোড, মোহাম্মদপুর, ঢাকা 1207</p>
          </div>
          <div className="bg-slate-100 p-8">
            <IoCallOutline className="text-primary text-5xl" />
            <h1 className="font-bold text-xl py-5">কল করুন</h1>
            <p>০১৭৭১১০৪৯০৮</p>
          </div>
          <div className="bg-slate-100 p-8">
            <CgMail className="text-primary text-5xl" />
            <h1 className="font-bold text-xl py-5">ইমেইল করুন</h1>
            <p>support@zanvisionlabs.com </p>
          </div>
          <div className="bg-slate-100 p-8">
            <FaRegClock className="text-primary text-5xl" />
            <h1 className="font-bold text-xl py-5">খোলা থাকার সময়</h1>
            <p>২৪ ঘণ্টা, সপ্তাহে ৭ দিন</p>
          </div>
        </motion.div>
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="md:p-10 p-5 flex flex-col gap-4 bg-slate-100"
        >
          <div className="flex md:flex-row flex-col gap-3">
            {/* Name Input */}
            <TextInput
              rules={{ required: "নাম অবশ্যই দিতে হবে" }}
              error={errors.name?.message}
              control={control}
              name="name"
              type="text"
              placeholder="আপনার নাম"
            />

            {/* Email Input */}
            <TextInput
              control={control}
              rules={{
                required: "ইমেইল অবশ্যই দিতে হবে",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: "সঠিক ইমেইল প্রদান করুন",
                },
              }}
              error={errors.email?.message}
              name="email"
              type="email"
              placeholder="আপনার ইমেইল"
            />
          </div>

          {/* Subject Input */}
          <TextInput
            type="text"
            name="subject"
            control={control}
            rules={{ required: "বিষয় অবশ্যই দিতে হবে" }}
            error={errors.subject?.message}
            placeholder="বিষয়"
          />

          {/* Message Input */}
          <TextAreaInput
            name="message"
            control={control}
            rules={{ required: "বার্তা দিতে হবে" }}
            error={errors.message?.message}
            placeholder="আপনার বার্তা লিখুন"
          />

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-primary flex items-center rounded-md px-8 py-2 mt-10 text-white hover:opacity-80"
            >
              {loading ? <Spinner /> : " বার্তা পাঠান"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
