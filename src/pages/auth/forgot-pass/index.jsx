"use client";
import dynamic from "next/dynamic";
import { Toastify } from "@/components/toastify";
import { privetRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Spinner from "@/components/spinner";

// Disable SSR to prevent hydration issues
const ForgotPass = dynamic(() => Promise.resolve(ForgotPassComponent), { ssr: false });

const ForgotPassComponent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await privetRequest.post("forgot/password/mail-send", {
        email: data?.email,
      });

      if (response.status === 200) {
        Toastify.Success(response?.data?.message);
        router.push(`/auth/verify-number?email=${data?.email}`);
      }
    } catch (error) {
      networkErrorHandeller(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Forgot Password?
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Enter your registered email, and we’ll send you a link to reset your password.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email Field */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 px-4 rounded-md hover:opacity-90 transition text-lg font-semibold"
            disabled={loading}
          >
            {loading ? (
              <>
               <Spinner/>
                Sending...
              </>
            ) : (
              "Send Code"
            )}
          </button>
        </form>

        {/* Back to Login */}
        <p className="text-sm text-center text-gray-600 mt-6">
          Remembered your password?{" "}
          <Link
            href="/auth/log-in"
            className="text-purple-500 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPass;
