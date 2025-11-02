import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { privetRequest, publicRequest } from "@/config/axios.config";
import QuizCompletionModal from "@/components/resultModal";
import { networkErrorHandeller } from "@/utils/helpers";
import withAuth from "@/HOC/withAuth";
import { Range } from "react-range";
import { QuizSkeleton } from "@/components/skeleton";

const Test = () => {
  const router = useRouter();
  const { id } = router.query;
  const [exam, setExam] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [userData, setUserData] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [sliderValue, setSliderValue] = useState([0]);
  const [loading,setLoading]=useState(false)
  const [answers, setAnswers] = useState({
    exam_id: null,
    total_mark: 0,
    // completed_at: sliderValue[0],
    answers: [],
  });
  console.log(sliderValue[0])
// console.log(answers)
  useEffect(() => {
    const fetchExam = async () => {
      setLoading(true)
      if (!id) return;
      try {
        const res = await publicRequest.get(`exam/${id}`);
        if (res?.status === 200) {
          const examData = res?.data?.data;
          setExam(examData);

          if (typeof window !== "undefined") {
            const storedExam = localStorage.getItem(`exam_${id}`);
            const storedTime = localStorage.getItem(`exam_time_${id}`);
            const storedExamId = localStorage.getItem("stored_exam_id");

            if (storedExam && storedTime && storedExamId === id) {
              const parsedExam = JSON.parse(storedExam);
              const storedTimestamp = JSON.parse(storedTime).startTime;
              const duration = JSON.parse(storedTime).duration;

              const elapsedTime = Math.floor(
                (Date.now() - storedTimestamp) / 1000
              );
              const remainingTime = Math.max(duration - elapsedTime, 0);

              setAnswers(parsedExam);
              setTimeRemaining(remainingTime);
            } else {
              localStorage.clear(); // Clear previous exam data if ID does not match
              localStorage.setItem("stored_exam_id", id);

              const initialAnswers = {
                exam_id: examData?.exam_id,
                total_mark: examData?.total_marks,
                completed_at:sliderValue[0],
                answers: examData?.question.map((q) => ({
                  question_id: q.question_id,
                  selected_option: 0,
                })),
              };

              const durationInSeconds = examData?.duration * 60;
              setTimeRemaining(durationInSeconds);

              const timeData = {
                duration: durationInSeconds,
                startTime: Date.now(),
              };

              setAnswers(initialAnswers);
              localStorage.setItem(
                `exam_${id}`,
                JSON.stringify(initialAnswers)
              );
              localStorage.setItem(`exam_time_${id}`, JSON.stringify(timeData));
            }
          }
          setLoading(false)
        }
      } catch (error) {
        networkErrorHandeller(error);
      }
    };

    if (id) fetchExam();
  }, [id]);

  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prevTime) => {
          const newTime = prevTime - 1;
          if (newTime <= 0) {
            clearInterval(timer);
            handleSubmit();
            return 0;
          }
          localStorage.setItem(
            `exam_time_${id}`,
            JSON.stringify({ duration: newTime, startTime: Date.now() })
          );
          return newTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeRemaining]);

  useEffect(() => {
    const sliderPosition = (1 - timeRemaining / (exam?.duration * 60)) * 100;
    setSliderValue([sliderPosition]);
  }, [timeRemaining, exam]);

  const handleAnswerChange = (questionId, selectedOption) => {
    const newAnswers = {
      ...answers,
      answers: answers.answers.map((answer) =>
        answer.question_id === questionId
          ? { ...answer, selected_option: selectedOption || 0 }
          : answer
      ),
    };
    setAnswers(newAnswers);
    localStorage.setItem(`exam_${id}`, JSON.stringify(newAnswers));
  };

  const handleSubmit = async () => {
    const updatedAnswers = {
      ...answers,
      completed_at: sliderValue[0], // Update completed_at with the latest slider value
    };
    try {
      const res = await privetRequest.post("user-answer", updatedAnswers);
      if (res && res.status === 200) {
        localStorage.removeItem(`exam_${id}`);
        localStorage.removeItem(`exam_time_${id}`);
        localStorage.removeItem("stored_exam_id");
        setUserData(res?.data?.data);
        setModalOpen(true);
      }
    } catch (error) {
      networkErrorHandeller(error);
    }
  };

if(loading){
  return <QuizSkeleton/>
}
 
  return (
  
   <>
 
    <div className="p-6 mt-16 container-custom">
      <div className="flex flex-col z-0 items-center max-w-md p-4  mx-auto">
            {/* Countdown Time */}
            <div className="mb-4 text-xl font-semibold text-gray-800">
              Time Left: {Math.floor(timeRemaining / 60)}m {timeRemaining % 60}s
            </div>
      
            {/* Countdown Slider */}
            <div className="w-full ">
              <Range
                step={1}
                min={0}
                max={100}
                values={sliderValue}
                onChange={(values) => setSliderValue(values)}
                renderTrack={({ props, children }) => (
                  <div
                    {...props}
                    className="h-2 bg-gray-300 rounded-full"
                    style={props.style}
                  >
                    {children}
                  </div>
                )}
                renderThumb={({ props }) => (
                  <div
                    {...props}
                    className="w-5 h-5 bg-primary rounded-full"
                    style={props.style}
                  />
                )}
              />
            </div>
          </div>

      <h1 className="text-2xl font-bold mb-4">{exam?.title}</h1>

      {60 * parseInt(exam?.duration) === 0 && (
        <p className="text-red-500">Time's up!</p>
      )}

      <form onSubmit={(e) => e.preventDefault()}>
        {exam?.question?.map((question, index) => {
          const selectedOption = answers?.answers?.find(
            (ans) => ans?.question_id === question?.question_id
          )?.selected_option;

          return (
            <div
              className="flex justify-center items-center w-full"
              key={question?.question_id}
            >
              <div className="flex flex-col w-full lg:w-2/3 mx-auto">
                <div className="mb-4 border p-5 w-full rounded-lg bg-slate-100">
                  <p className="font-semibold border-dashed border lg:text-start text-center text-lg border-primary px-3 py-6 rounded-lg">
                    {index + 1}. {question?.question}
                  </p>

                  {question?.option?.map((option, optIndex) => {
                    const isSelected = selectedOption === option?.option_id;
                    return (
                      <label
                        key={option?.option_id}
                        className={`flex w-full items-center border p-2 mt-3 rounded-full cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? "border-blue-500 bg-blue-100 shadow-md"
                            : "border-primary bg-white"
                        }`}
                        onClick={() =>
                          handleAnswerChange(
                            question?.question_id,
                            option?.option_id
                          )
                        }
                      >
                        <input
                          type="radio"
                          name={`question-${question.question_id}`}
                          value={option?.option_id}
                          checked={isSelected}
                          onChange={() => {}}
                          className="w-5 h-5 mr-3"
                        />
                        <span className="text-gray-700 text-lg">
                          {option?.option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Submit Exam
          </button>
        </div>
      </form>

      {modalOpen && (
        <QuizCompletionModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          user={userData}
        />
      )}
    </div></>
 
  );
};

export default withAuth(Test);
