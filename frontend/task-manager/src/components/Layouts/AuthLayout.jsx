import React from "react";

const AVATARS = [
  "https://i.pravatar.cc/80?img=12",
  "https://i.pravatar.cc/80?img=32",
  "https://i.pravatar.cc/80?img=45",
];

const TaskPreviewCard = () => (
  <motion className="bg-white rounded-xl p-4 shadow-lg w-[280px] shrink-0">
    <motion className="flex items-start justify-between gap-2 mb-2">
      <motion className="flex flex-wrap gap-1.5">
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EDE9FE] text-[#7C3AED]">
          Pending
        </span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#FFEDD5] text-[#EA580C]">
          Medium Priority
        </span>
      </motion>
      <motion className="flex items-center">
        <motion className="flex -space-x-2">
          {AVATARS.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="w-6 h-6 rounded-full border-2 border-white object-cover"
            />
          ))}
        </motion>
        <span className="ml-1 text-[10px] font-semibold text-gray-600 bg-gray-100 rounded-full w-5 h-5 flex items-center justify-center">
          +2
        </span>
      </motion>
    </motion>

    <h4 className="text-sm font-bold text-gray-900 mb-1">Social Media Campaign</h4>
    <p className="text-[10px] text-gray-500 leading-relaxed mb-3">
      Plan and schedule posts across platforms, track engagement, and align
      content with brand goals for the upcoming quarter.
    </p>

    <p className="text-[10px] text-gray-600 mb-1">Task Done 4 / 10</p>
    <motion className="h-1.5 bg-gray-200 rounded-full mb-3 overflow-hidden">
      <motion className="h-full w-[40%] bg-primary rounded-full" />
    </motion>

    <motion className="flex justify-between text-[10px]">
      <motion>
        <p className="text-gray-400">Start Date</p>
        <p className="font-semibold text-gray-800">16th April 2026</p>
      </motion>
      <motion>
        <p className="text-gray-400">Due Date</p>
        <p className="font-semibold text-gray-800">21st April 2026</p>
      </motion>
    </motion>
  </motion>
);

const UserPreviewCard = ({ name, email, img }) => (
  <motion className="bg-white rounded-xl px-3 py-2.5 shadow-lg flex items-center gap-2.5 w-[200px] shrink-0">
    <img
      src={img}
      alt={name}
      className="w-9 h-9 rounded-full object-cover shrink-0"
    />
    <motion>
      <p className="text-xs font-bold text-gray-900 leading-tight">{name}</p>
      <p className="text-[10px] text-gray-500 leading-tight">{email}</p>
    </motion>
  </motion>
);

const AuthDecorPanel = () => (
  <motion className="relative w-full h-full flex items-center justify-center overflow-hidden">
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

    <motion className="relative z-10 flex flex-col items-center py-8">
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

      <motion className="flex gap-4 mb-1">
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
      </motion>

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
    </motion>
  </motion>
);

const AuthLayout = ({ children }) => (
  <motion className="min-h-screen flex">
    <motion className="w-full lg:w-1/2 bg-white flex flex-col px-8 sm:px-12 lg:px-16 xl:px-20">
      <motion className="pt-8 pb-6 flex items-center gap-2.5">
        <motion className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-lg leading-none">W</span>
        </motion>
        <span className="text-primary font-bold text-xl tracking-tight">
          WorkNest
        </span>
      </motion>

      <motion className="flex-1 flex flex-col justify-center pb-12 max-w-[420px] w-full mx-auto lg:mx-0">
        {children}
      </motion>
    </motion>

    <motion className="hidden lg:flex lg:w-1/2 bg-primary relative">
      <AuthDecorPanel />
    </motion>
  </motion>
);

export default AuthLayout;
