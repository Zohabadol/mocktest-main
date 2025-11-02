"use client"; // For Next.js App Router

import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { publicRequest } from "@/config/axios.config";
import { useRouter } from "next/router";
import { Toastify } from "@/components/toastify";
import { networkErrorHandeller } from "@/utils/helpers";
import Spinner from "@/components/spinner";

const SetNewPass = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const user=router?.query?.email
const [loading,setLoading]=useState(false)
  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Handle Password Reset
  const onSubmit = async (data) => {
    setLoading(true)
    try {
        const res=await publicRequest.post('forgot-password-update',{email:user,password:data?.password})
       if(res?.status===200){
       
        Toastify.Success(res.data?.message)
        router.push('/auth/log-in')
        setLoading(false)
       }
    } catch (error) {
        networkErrorHandeller(error)
        setLoading(false)
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        {/* Title */}
        <h1 className="text-2xl font-extrabold text-center text-gray-800 mb-6">
          Set New Password
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* New Password Field */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {/* Eye Icon */}
              <span
                className="absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash className="text-gray-600" /> : <FaEye className="text-gray-600" />}
              </span>
            </div>
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Reset Password Button */}
          <button
            type="submit"
            className="w-full justify-center flex items-center bg-gradient-to-r from-red-500 to-blue-600 text-white py-2 px-4 rounded-md hover:opacity-90 transition text-lg font-semibold"
          >
           {loading ? <> <Spinner/> Updating.... </>: " Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetNewPass;
