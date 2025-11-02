import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { privetRequest, publicRequest } from "@/config/axios.config";
import { GiSandsOfTime } from "react-icons/gi";
import { GrAchievement } from "react-icons/gr";
import { FcQuestions } from "react-icons/fc";
import { BiSolidDownArrow, BiSolidUpArrow } from "react-icons/bi";
import { CategorySkeleton, ExamSkeleton } from "@/components/skeleton";
import { networkErrorHandeller } from "@/utils/helpers";

const Exam = () => {
  const [expandedCategories, setExpandedCategories] = useState({});
  const [categories, setCategories] = useState([]);
  const [examList, setExamList] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null); // For modal
  const [loadingCategories, setLoadingCategories] = useState(true); // Loading state for categories
  const [loadingExams, setLoadingExams] = useState(false); // Loading state for exams
  const router = useRouter();
  const [categoryname,setCategoryName]=useState("সকল পরীক্ষা")
  // category fetch
  const categoryFetch = async () => {
    try {
      const res = await privetRequest.get("category");
      if (res?.status === 200) {
        setCategories(res?.data?.data);
        setLoadingCategories(false);
      }
    } catch (error) {
      networkErrorHandeller(error);
    }
  };

  const fetchExam = useCallback(async () => {
    setLoadingExams(true);
    try {
      const res = await privetRequest.get("exam");
      if (res?.status == 200) {
        console.log(res?.data?.data);
        setExamList(res?.data?.data);
        setLoadingExams(false);
      }
    } catch (error) {}
  });

  useEffect(() => {
    categoryFetch();
    fetchExam();
  }, []);

  const toggleCategory = async (category,name) => {
    setLoadingExams(true); // Set exams loading state to true
    setCategoryName(name)
    try {
      const res = await privetRequest.get(`/category/${category?.category_id}`);
      if (res?.status === 200) {
        setExamList(res?.data?.data?.exam_list || []);
        setLoadingExams(false); // Set exams loading state to false once data is fetched
      }
    } catch (error) {
      setLoadingExams(false);
    }

    setExpandedCategories((prev) => ({
      ...prev,
      [category.category_id]: !prev[category.category_id],
    }));
  };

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

  const renderCategories = (category) => (
    <div key={category.category_id} className="mb-4">
      <div
        onClick={() => toggleCategory(category,category?.category_name)}
        className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-lg shadow-sm hover:bg-gray-200 cursor-pointer"
      >
        <h2 className="font-semibold text-gray-800">
          {category.category_name}
        </h2>
        {category.child && category.child.length > 0 && (
          <button className="text-sm text-gray-600 bg-white border border-gray-300 rounded-md px-2 py-1 hover:bg-gray-50 hover:border-gray-400">
            {expandedCategories[category.category_id] ? "-" : "+"}
          </button>
        )}
      </div>
      {expandedCategories[category.category_id] &&
        category.child &&
        category.child.length > 0 && (
          <div className="ml-6 mt-2">
            {category.child.map((child) => renderCategories(child))}
          </div>
        )}
    </div>
  );

  const renderExamCards = () => {
    if (loadingExams) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array(6)
            .fill()
            .map((_, index) => (
              <ExamSkeleton key={index} />
            ))}
        </div>
      );
    }

    if (!examList || examList?.length === 0) {
      return (
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-700">
          পরীক্ষার ডাটা পাওয়া যায়নি, পরে আবার চেষ্টা করুন।
          </h2>
          <p className="text-base font-semibold text-primary">
          দয়া করে ভিন্ন একটি ক্যাটাগরি নির্বাচন করুন।
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  ">
        {examList.map((exam) => (
          <div
            key={exam?.exam_id}
            onClick={() => handleExamClick(exam)}
            className="relative h-48 md:h-56 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-300"
              style={{
                backgroundImage: exam?.thumbnail
                  ? `url(${process.env.NEXT_PUBLIC_API_SERVER}${exam?.thumbnail})`
                  : `url('/images/exam.jpg)`,
              }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
              <h3 className="font-bold text-primary text-lg">
                {exam?.exam_name}
              </h3>
              <p className="text-sm opacity-90 flex items-center gap-2">
                <GiSandsOfTime className="text-primary" />{" "}
                <span>সময়: {exam?.duration} মিনিট</span>
              </p>
              <p className="text-sm opacity-90 flex items-center gap-2">
                <GrAchievement className="text-primary" /> মোট নম্বর:{" "}
                {exam?.total_marks}
              </p>
              <p className="text-sm opacity-90 flex items-center gap-2">
                <FcQuestions /> প্রশ্নসমূহ: {exam?.total_questions}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col sm:flex-row  bg-gray-50 mt-20 ">
      {/* Mobile Dropdown for Categories */}
      <div className="sm:hidden px-4 py-2 bg-white shadow-md relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-full text-left bg-gray-200 px-4 py-2 rounded-lg shadow-md flex justify-between items-center"
        >
          <span className="font-semibold text-gray-700">ক্যাটাগরি নির্বাচন করুন</span>
          <span className="text-lg">
            {dropdownOpen ? <BiSolidUpArrow /> : <BiSolidDownArrow />}
          </span>
        </button>

        {dropdownOpen && (
          <div className="absolute left-0 w-full bg-white shadow-lg mt-2 rounded-lg max-h-60 overflow-y-auto z-50 p-4 border">
            {loadingCategories ? (
              <div className="space-y-4">
                {Array(5)
                  .fill()
                  .map((_, index) => (
                    <CategorySkeleton key={index} />
                  ))}
              </div>
            ) : (
              categories?.map((category) => renderCategories(category))
            )}
          </div>
        )}
      </div>

      {/* Sidebar for larger screens */}
      <div className="hidden sm:block w-1/4 p-6 border-r border-gray-200 overflow-y-auto bg-white">
        <h1 className="text-xl font-bold text-gray-800 mb-6">
        আপনার পরীক্ষা খুঁজুন
        </h1>
        {loadingCategories ? (
          <div className="space-y-4">
            {Array(5)
              .fill()
              .map((_, index) => (
                <CategorySkeleton key={index} />
              ))}
          </div>
        ) : (
          categories?.map((category) => renderCategories(category))
        )}
      </div>

      {/* Exam List */}
      <div className="w-full sm:w-3/4 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">{categoryname}</h2>
        {renderExamCards()}
      </div>

      {/* Confirmation Modal */}
      {selectedExam && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-5 rounded-lg shadow-lg w-72 m-5 text-center">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
            পরীক্ষা শুরু করবেন: {selectedExam?.exam_name}?
            </h2>
            <p className="text-gray-600 mb-6">
            আপনি কি নিশ্চিত যে এখনই এই পরীক্ষা দিতে চান?
            </p>

            <div className="flex justify-between">
              <button
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                onClick={handleCloseModal}
              >
                বাতিল করুন
              </button>
              <button
                className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-600"
                onClick={handleStartExam}
              >
                 শুরু করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exam;
