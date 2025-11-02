import CountUp from "@/components/count";
import { privetRequest } from "@/config/axios.config";
import withAuth from "@/HOC/withAuth";
import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";

const SkeletonBox = () => (
  <div className="animate-pulse bg-gray-300 h-12 w-full rounded"></div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await privetRequest.get("user/dashboard-details");
      if (res.status === 200) {
        setData(res?.data?.data);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  let achievements = data?.userRankings?.filter(rank => rank?.rank < 10).length || 0;

  return (
    <div className="p-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-primary mb-4">ড্যাশবোর্ড</h1>
          <p className="text-lg text-gray-600">
            স্বাগতম! এখানে আপনি আপনার পারফরম্যান্স, অর্জন এবং আসন্ন পরীক্ষার আপডেট দেখতে পারবেন।
          </p>
        </header>

        {/* Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {[
            { title: "মোট পরীক্ষা", value: data?.countExam, description: `আপনি এখন পর্যন্ত ${data?.countExam || 0} টি পরীক্ষায় অংশগ্রহণ করেছেন।`, color: "indigo-600" },
            { title: "অর্জন", value: achievements, description: `আপনি ${achievements} টি পরীক্ষায় শীর্ষ ১০-এ অবস্থান করেছেন।`, color: "green-600" },
             { title: "আসন্ন পরীক্ষা", value: 0, description: "পরবর্তী পরীক্ষার জন্য প্রস্তুত থাকুন!", color: "red-600" },
          ].map((stat, index) => (
            <div key={index} className={clsx(
              "relative border-dashed bg-slate-200 border-primary border-2 rounded-lg p-6",
              stat.color === "indigo-600" && "hover:bg-indigo-50",
              stat.color === "green-600" && "hover:bg-green-50",
              stat.color === "red-600" && "hover:bg-red-50"
            )}>
              <h2 className={`text-2xl font-semibold text-${stat.color}`}>{stat.title}</h2>
              <div className={`text-5xl font-bold text-${stat?.color} mt-4`}>
                {data ? <CountUp end={stat.value || 0} startCounting={true} /> : <SkeletonBox />}
              </div>
              <p className="mt-2 text-gray-600">{ stat?.description }</p>
            </div>
          ))}
        </section>

        {/* Additional Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {[
            { title: "গড় স্কোর", value: data?.averageScore, description: "আপনার সামগ্রিক পরীক্ষার গড় স্কোর।" },
            { title: "মোট সময় ব্যয়", value: data?.timeSpent , description: "আপনার অনুশীলন পরীক্ষাগুলিতে ব্যয় করা মোট সময়।" },
            { title: "মোট নম্বর", value: data?.totalScore, description: `তুমি মোট  ${data?.totalScore}  মার্ক পেয়েছো।` },
          ].map((info, index) => (
            <div key={index} className="relative bg-white shadow-md rounded-lg p-6 hover:bg-primary transition-all duration-300">
              <h2 className="text-xl font-semibold text-gray-800">{info?.title}</h2>
              <p className="text-4xl font-extrabold mt-2">{data ? info?.value ||0 : <SkeletonBox />}</p>
              <p className="mt-2 text-gray-600">{ info?.description }</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);
