import React from "react";

const Loader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFE6FD] via-white to-[#E0F8F5] p-6">
      <div className="w-full max-w-md p-6 rounded-2xl shadow-2xl backdrop-blur-md bg-white/60 border border-white/30">
        <div className="flex items-center gap-4">
          {/* Spinner area */}
          <div className="relative flex-shrink-0 w-20 h-20 flex items-center justify-center">
            {/* Outer ring */}
            <div
              className="loading loading-ring loading-lg absolute text-pink-400"
              aria-hidden="true"
            ></div>

            {/* Middle ball */}
            <div
              className="loading loading-ball loading-md absolute text-teal-400 scale-75"
              aria-hidden="true"
            ></div>

            {/* Center icon */}
            <div className="absolute w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="w-5 h-5 text-pink-500"
              >
                <path
                  d="M12 2v20M2 12h20"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Text area */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-800">Loading...</h3>
            <p className="mt-1 text-sm text-gray-600">
              Please wait a moment while we prepare things for you.
            </p>

            {/* Subtle progress animation */}
            <div className="mt-4 w-full flex items-center gap-2">
              <div className="h-2 rounded-full bg-gradient-to-r from-pink-300 to-teal-300 animate-pulse w-3/5"></div>
              <div className="h-2 rounded-full bg-white/60 w-2/5"></div>
            </div>
          </div>
        </div>

        {/* Screen reader helper */}
        <span className="sr-only">Loading — please wait</span>
      </div>
    </div>
  );
};

export default Loader;
