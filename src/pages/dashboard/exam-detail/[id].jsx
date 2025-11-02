import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { FaCheckCircle, FaCheckSquare, FaTimesCircle } from "react-icons/fa";
import { privetRequest } from "@/config/axios.config";
import { ImCross } from "react-icons/im";
import { networkErrorHandeller } from "@/utils/helpers";

const ExamDetail = () => {
  const router = useRouter();
  const { id } = router.query;
  const [exams, setExams] = useState([]);
  const [examResult, setExamResult] = useState({});
  const [examRanking, setExamRanking] = useState([]);

  useEffect(() => {
    if (!id) return;
    const fetchExamList = async () => {
      try {
        const res = await privetRequest.get(`exam-list/${id}`);
        setExams(res?.data?.data);
      } catch (error) {
        networkErrorHandeller(error);
      }
    };
    fetchExamList();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const fetchExamResult = async () => {
      try {
        const res = await privetRequest.get(`exam-result/${id}`);
        setExamResult(res?.data?.data);
      } catch (error) {
        networkErrorHandeller(error);
      }
    };
    fetchExamResult();
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const fetchExamRanking = async () => {
      try {
        const res = await privetRequest.get(`exam-ranking/${id}`);
        setExamRanking(res?.data?.data);
      } catch (error) {
        networkErrorHandeller(error);
      }
    };
    fetchExamRanking();
  }, [id]);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto p-8 border-t-4 border-primary">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          {examResult?.exam_name?.exam_name} - পরীক্ষা পর্যালোচনা
        </h1>
        <div className="my-10 text-center">
          <h3 className="text-3xl font-semibold text-gray-800">
            আপনার ফলাফল: <span className="text-blue-600 font-bold">{examResult?.score} / {examResult?.exam_name?.total_marks}</span>
          </h3>
          <h1 className="text-xl">
            আপনার র‍্যাঙ্ক: <span className="text-primary font-bold">{examRanking?.your_rank}</span>
          </h1>
        </div>
        {exams?.map((q, index) => {
          const correctOption = q?.question?.option.find((opt) => opt.is_correct === 1);
          const selectedOption = q?.question?.option.find((opt) => opt.option_id === q.selected_option);
          const isCorrect = selectedOption?.is_correct === 1;

          return (
            <div key={index} className="mb-8 p-6 bg-gray-50 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {index + 1}. {q?.question?.question}
              </h2>

              <div className="space-y-2">
                {q?.question?.option.map((option, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between px-4 py-3 rounded-md border-2 text-lg font-medium transition-all 
                      ${q.selected_option === option.option_id ? (isCorrect ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500") : "border-gray-300"}`}
                  >
                    <p>{option?.option}</p>
                    {q.selected_option === option.option_id && (
                      <span className={isCorrect ? "text-green-600" : "text-red-600"}>
                        {isCorrect ? <FaCheckCircle size={20} /> : <FaTimesCircle size={20} />}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 text-lg font-medium">
                {isCorrect ? (
                  <p className="text-green-600 flex items-center gap-2">
                    <FaCheckSquare /> আপনার উত্তর সঠিক!
                  </p>
                ) : (
                  <div className="text-red-600 flex items-center gap-2">
                    <ImCross /> <p>আপনার উত্তর ভুল। সঠিক উত্তর হলো: <span className="font-bold">{correctOption?.option}</span></p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExamDetail;
