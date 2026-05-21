// import React, { useState,useEffect } from "react";

// function Counter() {
//   const [count, setcount] = useState(0);
//   const [value,setValue] =useState(1);
//   useEffect(()=>{
//     console.log('COUNT CHANGED to', [count])
//   },[count])

//   function Increment() {
//       setcount(count +Number(value));
//     }
//   }

//   function Decrement() {
//     if (count > 0) {
//       setcount(count -Number(value));
//     }
//   }

//   function Reset() {
//     setcount(0);
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-gray-800 px-4">
      
//       <div className="w-full max-w-sm bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl text-center hover:scale-105 transition duration-300">
        
//         <h1 className="text-6xl font-extrabold text-white mb-8 drop-shadow-lg">
//           {count}
//         </h1>

//         <div className="flex flex-col gap-4">
          
//           <button
//             onClick={Increment}
//             className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl text-lg font-semibold shadow-lg transition duration-300 active:scale-95"
//           >
//             Increment
//           </button>

//           <button
//             onClick={Decrement}
//             className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl text-lg font-semibold shadow-lg transition duration-300 active:scale-95"
//           >
//             Decrement
//           </button>

//           <button
//             onClick={Reset}
//             className="bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-xl text-lg font-semibold shadow-lg transition duration-300 active:scale-95"
//           >
//             Reset
//           </button>

//         </div>

//         <p className="text-gray-300 mt-6 text-sm">
//           Counter Range: 0 - 20
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Counter;