export const ProfileSkeleton = () => {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-4xl p-8 bg-white rounded-lg border-primary border-dashed border-2">
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32 animate-pulse bg-gray-300 rounded-full" />
            <div className="space-y-4">
              <div className="w-48 h-6 bg-gray-300 animate-pulse rounded" />
              <div className="w-32 h-4 bg-gray-300 animate-pulse rounded" />
              <div className="w-56 h-4 bg-gray-300 animate-pulse rounded" />
            </div>
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-gray-700">Profile Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <div className="w-full h-6 bg-gray-300 animate-pulse rounded" />
              </div>
              <div>
                <div className="w-full h-6 bg-gray-300 animate-pulse rounded" />
              </div>
              <div>
                <div className="w-full h-6 bg-gray-300 animate-pulse rounded" />
              </div>
              <div>
                <div className="w-full h-6 bg-gray-300 animate-pulse rounded" />
              </div>
            </div>
            <div className="mt-6 flex space-x-4">
              <div className="w-24 h-8 bg-gray-300 animate-pulse rounded" />
              <div className="w-32 h-8 bg-gray-300 animate-pulse rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  };
  

  export const ExamCardSkeleton = () => {
    return (
      <div className="relative bg-white shadow-lg rounded-xl overflow-hidden animate-pulse">
        {/* Background Image or Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-400 flex items-center justify-center text-gray-700 text-xl font-semibold">
         
        </div>
  
        {/* Content with Glassmorphism Effect */}
        <div className="relative z-10 p-6 text-white flex flex-col items-center text-center">
          {/* Skeleton for Exam Title */}
          <div className="w-32 h-6 bg-gray-300 rounded mb-4" />
  
          {/* Skeleton for Exam Details */}
          <div className="mt-4 bg-white/20 backdrop-blur-md p-3 rounded-lg w-full">
            <div className="w-28 h-4 bg-gray-300 rounded mb-2" />
            <div className="w-32 h-4 bg-gray-300 rounded mb-2" />
            <div className="w-24 h-4 bg-gray-300 rounded mb-2" />
          </div>
  
          {/* Skeleton for Action Button */}
          <div className="w-full mt-4 bg-primary/50 py-2 px-6 rounded-full text-lg font-semibold shadow-md" />
        </div>
      </div>
    );
  };
  export const CategorySkeleton = () => {
    return (
      <div className="mb-4">
        <div className="flex items-center justify-between bg-gray-200 px-4 py-2 rounded-lg shadow-sm">
          <div className="w-32 h-4 bg-gray-300 rounded"></div>
          <div className="w-10 h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  };
  
 export const ExamSkeleton = () => {
    return (
      <div className="relative h-48 md:h-56 rounded-lg overflow-hidden shadow-sm animate-pulse bg-gray-200">
      <div className="absolute inset-0 bg-gray-300"></div>

      <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white">
        <div className="h-6 w-3/4 bg-gray-400 rounded"></div>
        <div className="h-4 w-1/2 bg-gray-400 rounded mt-2"></div>
        <div className="h-4 w-1/3 bg-gray-400 rounded mt-2"></div>
        <div className="h-4 w-1/4 bg-gray-400 rounded mt-2"></div>
      </div>
    </div>
    );
  };

  export const QuizSkeleton = () => {
    return (
      <div className="p-6 mt-16 container-custom animate-pulse">
        <div className="flex flex-col items-center max-w-md p-4 mx-auto">
          {/* Countdown Time */}
          <div className="mb-4 h-6 w-32 bg-gray-300 rounded"></div>
  
          {/* Countdown Slider */}
          <div className="w-full h-2 bg-gray-300 rounded-full"></div>
        </div>
  
        {/* Exam Title */}
        <div className="h-8 w-1/2 bg-gray-300 rounded mx-auto my-4"></div>
  
        {/* Questions Skeleton */}
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex justify-center items-center w-full"
            >
              <div className="flex flex-col w-full lg:w-2/3 mx-auto">
                <div className="mb-4 border p-5 w-full rounded-lg bg-gray-200">
                  <div className="h-6 w-3/4 bg-gray-300 rounded mb-4"></div>
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, optIndex) => (
                      <div
                        key={optIndex}
                        className="h-10 w-full bg-gray-300 rounded-full"
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {/* Submit Button Skeleton */}
        <div className="flex justify-center mt-4">
          <div className="h-10 w-40 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  };
  
  export const CartSkeleton=()=>{
    return (
      <div className="p-4 bg-white border rounded-lg shadow-sm cursor-pointer animate-pulse">
  {/* Skeleton Image */}
  <div className="w-full h-40 bg-gray-300 rounded-md mb-4"></div>
  
  {/* Skeleton Title */}
  <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
  
  {/* Skeleton Duration */}
  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
</div>

    )
  }