 'use client'

// interface Toggleprops  {
//   label?:string;
//   checked?:boolean;
//   onChange?: any;

// }

// export default function Toggle({ label, checked, onChange }:Toggleprops) {
//   return (
//     <label className="inline-flex items-center cursor-pointer select-none">
//       <span className="mr-2 text-sm font-medium text-gray-600">{label}</span>
//       <div className="relative">
//         <input 
//           type="checkbox" 
//           className="sr-only peer" 
//           checked={checked}
//           onChange={(e) => onChange(e.target.checked)}
//         />
//         <div className="toggle-slot peer-checked:bg-gray-700"></div>
//         <div className="toggle-dot peer-checked:translate-x-5"></div>
//       </div>
//     </label>
//   )
// }

import { useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";
// import { FaCircle } from "react-icons/fa6";
import { FaCircle } from "react-icons/fa";



export default function Toggle() {
  const [on, setOn] = useState(false);

  return (
    <div
      onClick={() => setOn(!on)}
      style={{
        width: "50px",
        height: "25px",
        background: on ? "#181d1a" : "#ddd",
        borderRadius: "20px",
        display: "flex",
        alignItems: "center",
        padding: "5px",
        cursor: "pointer",
        transition: "background 0.3s"
      }}
    >
      <div
        style={{
          width: "19px",
          height: "19px",
          borderRadius: "50%",
          background: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: on ? "translateX(25px)" : "translateX(0)",
          transition: "transform 0.3s"
        }}
      >
        {on ? <FaCircle size={5} className="text-white" /> : <FaCircle size={5} className="text-white" />}
      </div>
    </div>
  );
}