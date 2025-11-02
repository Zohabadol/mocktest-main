import { Toastify } from "@/components/toastify";
import Cookies from "js-cookie";
export const setToken = async (token) => {
  Cookies.set("mockTestBd-token", token, { expires: 7, path: "/" }); // Set token with expiration (7 days) and path
  return true;
};

export const getToken = () => {
  if (typeof window !== "undefined") {
    return Cookies.get("mockTestBd-token"); // Retrieve token from cookie
  }
};
//   remove token from cookie

export const removeToken = () => {
  Cookies.remove("mockTestBd-token"); // Removes the 'mockTestBd-token' from cookies
};
export const isValidPhone = () => {
  const regex = /^(?:\+88|88)?(01[3-9]\d{8})$/i;
  return regex;
};
/* E-mail valid check */
export const isValidEmail = () => {
  const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return regex;
};
/* Global network error handeller */
export const networkErrorHandeller = (error) => {
  if (
    error &&
    error.response &&
    error.response.data &&
    error.response.data.errors
  ) {
    error.response.data.errors.map((item) => {
      return (
        <span className="">
          {Toastify.Error(error?.response?.data?.errors[0])}
        </span>
      );
    });
  } else {
    return Toastify.Error("Something going wrong, Try again.");
  }
};
