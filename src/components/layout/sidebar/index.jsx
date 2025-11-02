import { useAuth } from "@/components/context/AuthContext";
import { Toastify } from "@/components/toastify";
import { removeToken } from "@/utils/helpers";
import Link from "next/link";
import { useRouter } from "next/router";
import { AiOutlineFileDone } from "react-icons/ai";
import { FaUserGraduate } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { LuLayoutDashboard } from "react-icons/lu";
import { useCallback, useMemo } from "react";

export default function Sidebar() {
  const router = useRouter();
  const { updateToken } = useAuth();

  // 🔹 Sidebar Links লিস্ট
  const links = useMemo(
    () => [
      { name: "ড্যাশবোর্ড", path: "/dashboard", icon: <LuLayoutDashboard /> },
      { name: "প্রোফাইল", path: "/dashboard/profile", icon: <FaUserGraduate /> },
      { name: "আমার অংশগ্রহণ", path: "/dashboard/participated", icon: <AiOutlineFileDone /> },
    ],
    []
  );

  // 🔹 লগআউট ফাংশন
  const logout = useCallback(() => {
    removeToken();
    Toastify.Success("সফলভাবে লগআউট করা হয়েছে");
    updateToken();
    router.push("/");
  }, [router, updateToken]);

  return (
    <div className="w-full md:h-screen z-0 md:bg-gray-200 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-8 border-b border-gray-700 pb-4">ড্যাশবোর্ড</h2>

      {/* ✅ ডেস্কটপ সাইডবার */}
      <ul className="space-y-6 hidden md:block">
        {links.map((link, index) => {
          const isActive = router.pathname === link.path; // Ensures only one active link at a time
          return (
            <li key={index}>
              <Link href={link.path}>
                <p
                  className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-lg cursor-pointer transition-colors duration-300 ${
                    isActive ? "bg-primary text-white" : "hover:bg-primary hover:text-white"
                  }`}
                >
                  {link.icon} {link.name}
                </p>
              </Link>
            </li>
          );
        })}
        <li>
          <p
            onClick={logout}
            className="px-4 py-2 flex items-center gap-2 text-red-600 font-bold rounded-lg cursor-pointer hover:bg-primary hover:text-white transition-colors duration-300"
          >
            লগ আউট <IoIosLogOut />
          </p>
        </li>
      </ul>

      {/* ✅ মোবাইল সাইডবার */}
      <ul className="flex gap-1 md:hidden flex-wrap">
        {links.map((link, index) => {
          const isActive = router.pathname === link.path; // Ensures only one active link at a time
          return (
            <li key={index}>
              <Link href={link.path}>
                <p
                  className={`flex items-center gap-2 px-4 border py-2 font-semibold rounded-lg cursor-pointer transition-colors duration-300 ${
                    isActive ? "bg-primary text-white" : "hover:bg-primary hover:text-white"
                  }`}
                >
                  {link.icon} {link.name}
                </p>
              </Link>
            </li>
          );
        })}
        <li>
          <p
            onClick={logout}
            className="px-4 py-2 flex items-center gap-2 text-red-600 font-bold rounded-lg cursor-pointer hover:bg-primary hover:text-white transition-colors duration-300"
          >
            লগ আউট <IoIosLogOut />
          </p>
        </li>
      </ul>
    </div>
  );
}
