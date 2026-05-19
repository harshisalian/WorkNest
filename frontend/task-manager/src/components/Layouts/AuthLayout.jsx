import React from "react";

const AVATARS = [
  "https://i.pravatar.cc/80?img=12",
  "https://i.pravatar.cc/80?img=32",
  "https://i.pravatar.cc/80?img=45",
];

const TaskPreviewCard = () => (
  <div className="bg-white rounded-xl p-4 shadow-lg w-70 shrink-0">
    <div className="flex items-start justify-between gap-2 mb-2">
      <div className="flex flex-wrap gap-1.5">
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EDE9FE] text-[#7C3AED]">
          Pending
        </span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#FFEDD5] text-[#EA580C]">
          Medium Priority
        </span>
      </div>
      <div className="flex items-center">
        <div className="flex -space-x-2">
          {AVATARS.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="w-6 h-6 rounded-full border-2 border-white object-cover"
            />
          ))}
        </div>
        <span className="ml-1 text-[10px] font-semibold text-gray-600 bg-gray-100 rounded-full w-5 h-5 flex items-center justify-center">
          +2
        </span>
      </div>
    </div>

    <h4 className="text-sm font-bold text-gray-900 mb-1">Social Media Campaign</h4>
    <p className="text-[10px] text-gray-500 leading-relaxed mb-3">
      Plan and schedule posts across platforms, track engagement, and align
      content with brand goals for the upcoming quarter.
    </p>

    <p className="text-[10px] text-gray-600 mb-1">Task Done 4 / 10</p>
    <div className="h-1.5 bg-gray-200 rounded-full mb-3 overflow-hidden">
      <div className="h-full w-[40%] bg-primary rounded-full" />
    </div>

    <div className="flex justify-between text-[10px]">
      <div>
        <p className="text-gray-400">Start Date</p>
        <p className="font-semibold text-gray-800">16th April 2026</p>
      </div>
      <div>
        <p className="text-gray-400">Due Date</p>
        <p className="font-semibold text-gray-800">21st April 2026</p>
      </div>
    </div>
  </div>
);

const UserPreviewCard = ({ name, email, img }) => (
  <div className="bg-white rounded-xl px-3 py-2.5 shadow-lg flex items-center gap-2.5 w-50 shrink-0">
    <img
      src={img}
      alt={name}
      className="w-9 h-9 rounded-full object-cover shrink-0"
    />
    <div>
      <p className="text-xs font-bold text-gray-900 leading-tight">{name}</p>
      <p className="text-[10px] text-gray-500 leading-tight">{email}</p>
    </div>
  </div>
);

const AuthDecorPanel = () => (
  <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
    <svg
      className="absolute inset-0 w-full h-full opacity-30"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="triPattern"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <polygon points="0,0 60,0 0,60" fill="rgba(255,255,255,0.08)" />
          <polygon points="60,0 120,0 60,60" fill="rgba(255,255,255,0.04)" />
          <polygon points="0,60 60,60 0,120" fill="rgba(255,255,255,0.06)" />
          <polygon points="60,60 120,60 60,120" fill="rgba(255,255,255,0.1)" />
          <line
            x1="0"
            y1="120"
            x2="120"
            y2="0"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#triPattern)" />
    </svg>

    <div className="relative z-10 flex flex-col items-center py-8">
      <TaskPreviewCard />

      <svg
        className="my-1"
        width="320"
        height="56"
        viewBox="0 0 320 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="160" y1="0" x2="160" y2="20" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="80" y1="20" x2="240" y2="20" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="80" y1="20" x2="80" y2="56" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="240" y1="20" x2="240" y2="56" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
      </svg>

      <div className="flex gap-4 mb-1">
        <UserPreviewCard
          name="Adam Cole"
          email="adam.cole@gmail.com"
          img="https://i.pravatar.cc/80?img=8"
        />
        <UserPreviewCard
          name="Luke Ryan"
          email="luke.ryan@gmail.com"
          img="https://i.pravatar.cc/80?img=15"
        />
      </div>

      <svg
        className="my-1"
        width="320"
        height="56"
        viewBox="0 0 320 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="80" y1="0" x2="80" y2="36" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="240" y1="0" x2="240" y2="36" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="80" y1="36" x2="240" y2="36" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="160" y1="36" x2="160" y2="56" stroke="white" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
      </svg>

      <TaskPreviewCard />
    </div>
  </div>
);

const AuthLayout = ({ children }) => (
  <div className="min-h-screen flex">
    <div className="w-full lg:w-1/2 bg-white flex flex-col px-8 sm:px-12 lg:px-16 xl:px-20">
      <div className="pt-8 pb-6 flex items-center gap-2.5">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-lg leading-none">W</span>
        </div>
        <span className="text-primary font-bold text-xl tracking-tight">
          WorkNest
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center pb-12 max-w-lg w-full mx-auto lg:mx-0">
        {children}
      </div>
    </div>

    <div className="hidden lg:flex lg:w-1/2 bg-primary relative">
      <AuthDecorPanel />
    </div>
  </div>
);

export default AuthLayout;
