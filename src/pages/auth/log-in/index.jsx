import { useCallback, useEffect, useState } from "react";
import { Toastify } from "@/components/toastify";
import { publicRequest } from "@/config/axios.config";
import Image from "next/image";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa"; // Importing React Icons for eye
import { getToken, networkErrorHandeller, setToken } from "@/utils/helpers";
import { useAuth } from "@/components/context/AuthContext";
import Link from "next/link";
import Spinner from "@/components/spinner";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { updateToken } = useAuth();
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const router = useRouter();
  const { redirect } = router.query;
  const [loading, setLoading] = useState(false);
  const onSubmit = useCallback(async (formData) => {
    setLoading(true);
    try {
      const res = await publicRequest.post("login", formData);
      if (res?.status === 200) {
        if (res?.data?.data?.token) {
          setToken(res?.data?.data?.token);
          updateToken(); // Set token in cookie
          Toastify.Success(res?.data?.data?.message);
          router.replace(redirect ? String(redirect) : "/dashboard");
          setLoading(false);
        }
      }
    } catch (error) {
      networkErrorHandeller(error); 
      setLoading(false);
    }
  });
  const handleGoogleLogin = async () => {
    // try {
    //     // const res=await publicRequest.get('auth/google')
    //     // console.log(res)

    // } catch (error) {

    // }
    window.location.href = `${process?.env?.NEXT_PUBLIC_API_SERVER}api/auth/google`;
  };

  useEffect(() => {
    if (getToken()) router.push("/"); // If token exists, redirect to home
  }, []);
  return (
    <div className="flex justify-center items-center min-h-screen mt-20 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            height={200}
            width={400}
            src="/images/logo.png" // Replace with your logo URL
            alt="Logo"
            className="w-24 h-16 rounded-full"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Welcome
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email Field */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-6 ">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"} // Toggle between text and password input types
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters long",
                  },
                })}
              />
              {/* Eye Icon for showing/hiding password */}
              <span
                className="absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)} // Toggle password visibility
              >
                {showPassword ? (
                  <FaEyeSlash className="text-gray-600" />
                ) : (
                  <FaEye className="text-gray-600" />
                )}
              </span>
            </div>
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end mb-6">
            <Link
              href="/auth/forgot-pass"
              className="text-sm text-blue-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <button  disabled={loading} 
            type="submit"
            className="w-full flex gap-2 items-center justify-center bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 px-4 rounded-md hover:opacity-90 transition text-lg font-semibold"
          >
              {loading ? <Spinner /> : "Login"}
          </button>
        </form>
        <div className="mt-4 flex justify-center">
          {/* google login  */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-primary text-white py-2 px-4 rounded-md hover:opacity-90 transition text-lg font-semibold flex items-center justify-center space-x-3"
          >
            <FaGoogle className="text-white" />
            <span>Login with Google</span>
          </button>
        </div>

        {/* Footer */}
        <p className="text-sm text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="text-blue-500 font-semibold hover:underline"
          >
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
