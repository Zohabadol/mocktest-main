import { useState, useEffect, useCallback } from 'react';
import { privetRequest } from '@/config/axios.config';
import Link from 'next/link';
import { ExamCardSkeleton } from '@/components/skeleton';
import { FcQuestions } from 'react-icons/fc';
import { GiSandsOfTime } from 'react-icons/gi';
import { GrAchievement } from 'react-icons/gr';

const ParticipatedExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true); // লোডিং স্টেট সেট করা হয়েছে
 console.log(exams)
  const fetchExams = useCallback(async () => {
    try {
      const res = await privetRequest.get('exam-list');
      if (res.status === 200) {
        setExams(res.data?.data || []); 
        setLoading(false); 
      }
    } catch (error) {
      setLoading(false); 
    }
  }, []);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  return (
    <div className="p-5 z-0">
      {/* পৃষ্ঠার শিরোনাম */}
      <h1 className=" text-xl md:text-3xl font-bold text-center text-primary mb-8">অংশগ্রহণকৃত পরীক্ষাসমূহ - আপনার পরীক্ষা ড্যাশবোর্ড</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
        
          Array(8)
            .fill()
            .map((_, index) => <ExamCardSkeleton key={index} />) // একাধিক স্কেলেটন দেখানো হবে
        ) : exams.length === 0 ? (
          <p>এই মুহূর্তে কোনো পরীক্ষা পাওয়া যাচ্ছে না।</p> // কোনো পরীক্ষা না থাকলে বার্তা দেখানো হবে
        ) : (
          // পরীক্ষার তথ্য লোড হয়ে গেলে পরীক্ষা কার্ড দেখানো হবে
          exams.map((exam) => (
            <div key={exam.exam_id} className="relative bg-white shadow-lg rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              {/* ব্যাকগ্রাউন্ড ছবি বা প্লেসহোল্ডার */}
              <div
                className={`absolute inset-0 bg-center bg-cover transition-all duration-300 ${
                  exam?.exam_name?.thumbnail ? '' : 'bg-gradient-to-b from-gray-200 to-gray-400 flex items-center justify-center text-gray-700 text-xl font-semibold'
                }`}
                style={{
                  backgroundImage: exam?.exam_name?.thumbnail
                    ? `url(${process.env.NEXT_PUBLIC_API_SERVER}/${exam?.exam_name?.thumbnail})`
                    : 'none',
                }}
              >
                {!exam?.exam_name?.thumbnail &&  <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80"></div>}
                {exam?.exam_name?.thumbnail && <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80"></div>}
              </div>

              {/* গ্লাসমরফিজম ইফেক্ট সহ কনটেন্ট */}
              <div className="relative z-10 p-6 text-gray-700 flex flex-col items-center text-center">
                {/* <h3 className="text-2xl font-bold tracking-wide transition-all duration-300 hover:text-gray-300">{exam?.exam_name?.exam_name}</h3> */}

                <div className="mt-4 bg-gray-500 backdrop-blur-md p-3 rounded-lg w-full">
              
                  <p className="text-primary font-medium flex text-lg items-center justify-center gap-2">
                  {exam?.exam_name?.exam_name} 
                  </p>
                  <p className="text-sm font-medium flex items-center justify-center gap-2">
                    <FcQuestions /> প্রশ্ন সংখ্যা: {exam?.exam_name?.total_questions}
                  </p>
                  <p className="text-sm font-medium flex items-center justify-center gap-2">
                    <GiSandsOfTime className="text-primary" />
                    সময়সীমা: {exam?.exam_name?.duration} মিনিট
                  </p>
                  <p className="text-sm font-medium flex items-center justify-center gap-2">
                    <GrAchievement className="text-primary" />
                    প্রাপ্ত নম্বর: {exam?.score}
                  </p>
                </div>

                <Link href={`/dashboard/exam-detail/${exam?.exam_id}`} className="w-full">
                  <p className="mt-4 w-full bg-primary py-2 px-6 rounded-full  font-semibold shadow-md hover:bg-primary/90 transition-all duration-300">
                    বিস্তারিত দেখুন
                  </p>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ParticipatedExams;
