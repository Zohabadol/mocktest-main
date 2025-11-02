import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { Toastify } from "@/components/toastify";
import { privetRequest, publicRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import Spinner from "@/components/spinner";

const VerifyNumber = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);
  const router = useRouter();
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);
  const [reloading, resetLoading] = useState(false);
  const [isClient, setIsClient] = useState(false); // New state to prevent hydration issues

  useEffect(() => {
    setIsClient(true); // Ensure component runs only on the client
    if (router.query.email) {
      setUser(router.query.email);
    }
  }, [router.query.email]);

  if (!isClient) return null; // Avoid rendering on the server


  const resend = async () => {
    console.log(user)
    resetLoading(true);
    try {
      const response = await publicRequest.post("forgot/password/mail-send", {
       email:user
      });

      if (response.status === 200) {
        Toastify.Success(response?.data?.message);
        
      }
    } catch (error) {
      networkErrorHandeller(error);
    } finally {
      resetLoading(false);
    }
  };

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, ""); // Ensure only digits are entered
    if (value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 4) {
      Toastify.Error("Please enter a valid OTP");
      return;
    }

    setLoading(true);
    try {
      const res = await publicRequest.post("forgot-code-check", {
        email: user,
        forgot_code: otpValue,
      });

      if (res?.status === 200) {
        Toastify.Success(res.data?.message || "OTP Verified Successfully");
        router.push(`/auth/new-pass?email=${user}`);
      }
    } catch (error) {
      networkErrorHandeller(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-custom mt-24 mx-auto py-6 sm:py-10 flex justify-center">
      <div className="flex flex-col items-center w-full px-4 sm:px-0">
        <h1 className="font-semibold text-lg sm:text-2xl text-center pb-4 sm:pb-10">
          Verify your phone number
        </h1>
        <div className="bg-primary w-full sm:w-[550px] p-6 sm:p-10 rounded-xl flex flex-col items-center">
          <h1 className="font-medium text-sm sm:text-base text-white text-center py-6 sm:py-10">
            We have sent an OTP to your phone number
          </h1>
          <p className="font-semibold text-sm sm:text-base text-white pb-4 text-center">
            Enter OTP number*
          </p>
          <div className="flex gap-2 sm:gap-4 justify-center">
            {otp.map((digit, index) => (
              <input
                key={`otp-${index}`} // Ensure unique and stable keys
                ref={(el) => (inputRefs.current[index] = el)}
                className="outline-none w-16 sm:w-24 h-16 sm:h-24 text-primary text-center font-bold text-2xl sm:text-3xl rounded-lg"
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              className="mt-6 sm:mt-10 text-primary flex justify-center items-center bg-white rounded-lg text-xs sm:text-sm font-bold py-3 sm:py-5 px-12 sm:px-20"
              disabled={loading}
            >
                {loading ? <Spinner /> : "Verify"}
            </button>
           
          </div>
          <button onClick={()=>resend()} className="mt-2 text-white font-semibold hover:text-gray-500 transition duration-300">
 {
  reloading ? "Sending...": " Resend"
 }
</button>

        </div>
      </div>
    </div>
  );
};

export default VerifyNumber;
