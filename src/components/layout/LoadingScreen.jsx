// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const LoadingScreen = ({ onComplete }) => {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setProgress((previous) => {
//         if (previous >= 100) {
//           clearInterval(interval);
//           return 100;
//         }

//         return Math.min(
//           previous + Math.floor(Math.random() * 8 + 3),
//           100
//         );
//       });
//     }, 100);

//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     if (progress === 100) {
//       const timeout = setTimeout(onComplete, 500);

//       return () => clearTimeout(timeout);
//     }
//   }, [progress, onComplete]);

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#050816] text-white"
//         exit={{ opacity: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         {/* Background glow */}

//         <div className="absolute h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />

//         <div className="relative flex flex-col items-center">

//           {/* Logo */}

//           <motion.h1
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-5xl font-black tracking-wider gradient-text"
//           >
//             ABINASH NATH PANDEY
//           </motion.h1>

//           <p className="mt-3 text-xs tracking-[0.4em] text-gray-400">
//             DIGITAL EXPERIENCE
//           </p>

//           {/* Animated ring */}

//           <div className="relative my-12 flex h-24 w-24 items-center justify-center">

//             <motion.div
//               className="loader-ring absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-500"
//             />

//             <motion.div
//               animate={{ scale: [1, 1.2, 1] }}
//               transition={{
//                 duration: 1.5,
//                 repeat: Infinity,
//               }}
//               className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 shadow-[0_0_35px_#6366f1]"
//             />
//           </div>

//           {/* Progress */}

//           <div className="w-64">

//             <div className="mb-3 flex justify-between text-xs text-gray-400">
//               <span>INITIALIZING EXPERIENCE</span>
//               <span>{progress}%</span>
//             </div>

//             <div className="h-1.5 overflow-hidden rounded-full bg-white/10">

//               <motion.div
//                 className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
//                 animate={{ width: `${progress}%` }}
//                 transition={{ duration: 0.2 }}
//               />

//             </div>

//             <p className="mt-5 text-center text-xs tracking-widest text-gray-500">
//               CRAFTING SOMETHING EXTRAORDINARY
//             </p>

//           </div>

//         </div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default LoadingScreen;


import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previous) => {
        if (previous >= 100) {
          clearInterval(interval);
          return 100;
        }

        return Math.min(
          previous + Math.floor(Math.random() * 8 + 3),
          100
        );
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(onComplete, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#050816] px-4 py-8 text-white sm:px-6"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]" />

        <div className="relative flex w-full max-w-3xl flex-col items-center text-center">

          {/* Logo / Name */}


          {/* Name with Background Light Reveal */}
          
{/* Cinematic Name Reveal */}
<div className="relative isolate w-full overflow-hidden py-3">

  {/* Background ambient glow */}
  <motion.div
    animate={{
      opacity: [0.3, 0.8, 0.3],
      scale: [0.9, 1.15, 0.9],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-24 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/30 blur-[45px] sm:h-32 sm:blur-[60px]"
  />

  {/* Moving neon energy beam */}
  <motion.div
    initial={{ x: "-150%", opacity: 0 }}
    animate={{
      x: "250%",
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration: 2.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 1.5,
    }}
    className="pointer-events-none absolute left-0 top-1/2 z-0 h-1/2 w-1/2 -translate-y-1/2"
    style={{
      background:
        "linear-gradient(90deg, transparent, rgba(34,211,238,0.15), rgba(34,211,238,0.65), rgba(139,92,246,0.7), rgba(59,130,246,0.3), transparent)",
      filter: "blur(18px)",
    }}
  />

  {/* Thin light streak */}
  <motion.div
    initial={{ x: "-120%", opacity: 0 }}
    animate={{
      x: "220%",
      opacity: [0, 0.9, 0.9, 0],
    }}
    transition={{
      duration: 2.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 1.5,
    }}
    className="pointer-events-none absolute left-0 top-1/2 z-0 h-[2px] w-1/3 -translate-y-1/2"
    style={{
      background:
        "linear-gradient(90deg, transparent, #22d3ee, #a78bfa, transparent)",
      boxShadow:
        "0 0 12px #22d3ee, 0 0 25px #8b5cf6",
    }}
  />

  {/* Name reveal */}
  <motion.h1
    initial={{
      opacity: 0,
      clipPath: "inset(0 100% 0 0)",
    }}
    animate={{
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
    }}
    transition={{
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 gradient-text w-full break-words text-3xl font-black leading-tight tracking-wide sm:text-4xl sm:tracking-wider md:text-5xl lg:text-6xl"
  >
    ABINASH NATH PANDEY
  </motion.h1>

  {/* Bottom neon accent */}
  <motion.div
    initial={{ scaleX: 0, opacity: 0 }}
    animate={{ scaleX: 1, opacity: 1 }}
    transition={{
      delay: 1.2,
      duration: 1,
      ease: "easeOut",
    }}
    className="relative z-10 mx-auto mt-3 h-[2px] w-2/3 max-w-xs origin-center rounded-full"
    style={{
      background:
        "linear-gradient(90deg, transparent, #22d3ee, #8b5cf6, #3b82f6, transparent)",
      boxShadow: "0 0 12px rgba(34,211,238,0.6)",
    }}
  />

</div>




          {/* Subtitle */}
          <p className="mt-3 text-[9px] font-medium tracking-[0.25em] text-gray-400 sm:text-xs sm:tracking-[0.4em] md:text-sm">
            DIGITAL EXPERIENCE
          </p>

          {/* Animated ring */}
          <div className="relative my-9 flex h-20 w-20 items-center justify-center sm:my-12 sm:h-24 sm:w-24 md:h-28 md:w-28">

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="loader-ring absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-500"
            />

            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="h-8 w-8 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 shadow-[0_0_35px_#6366f1] sm:h-10 sm:w-10 md:h-12 md:w-12"
            />
          </div>

          {/* Progress */}
          <div className="w-full max-w-[260px] sm:max-w-xs md:max-w-sm">

            <div className="mb-3 flex items-center justify-between gap-3 text-[9px] text-gray-400 sm:text-xs">
              <span className="min-w-0 text-left tracking-wide sm:tracking-wider">
                INITIALIZING EXPERIENCE
              </span>

              <span className="shrink-0 tabular-nums">
                {progress}%
              </span>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 sm:h-2">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>

            <p className="mt-5 px-1 text-center text-[9px] leading-relaxed tracking-[0.15em] text-gray-500 sm:text-xs sm:tracking-widest">
              CRAFTING SOMETHING EXTRAORDINARY
            </p>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
