// import HTML5 from "../image/html.png";
// import CSS3 from "../image/css.png";
// import JavaScript from "../image/JavaScript.png";
// import React from "../image/React.png";
// import Bootstrap from "../image/bootstrap.png";
// import Tailwind from "../image/tailwind.png";
// import Vite from "../image/vite.png";
// import TypeScript from "../image/ts.png";

// const Skills = ({ darkMode }) => {
//   const skills = [
//     {
//       name: "HTML5",
//       icon: HTML5,
//       level: 95,
//       color: "from-orange-500 to-amber-500",
//     },
//     {
//       name: "CSS3",
//       icon: CSS3,
//       level: 90,
//       color: "from-blue-500 to-cyan-500",
//     },
//     {
//       name: "JavaScript",
//       icon: JavaScript,
//       level: 88,
//       color: "from-yellow-500 to-amber-500",
//     },
//     {
//       name: "React",
//       icon: React,
//       level: 85,
//       color: "from-cyan-500 to-blue-500",
//     },
//     {
//       name: "Bootstrap",
//       icon: Bootstrap,
//       level: 95,
//       color: "from-teal-500 to-cyan-500",
//     },
//     {
//       name: "Tailwind CSS",
//       icon: Tailwind,
//       level: 95,
//       color: "from-green-500 to-emerald-500",
//     },
//     {
//       name: "Vite",
//       icon: Vite,
//       level: 95,
//       color: "from-blue-500 to-indige-500",
//     },
//     {
//       name: "TypeScript",
//       icon: TypeScript,
//       level: 95,
//       color: "from-red-500 to-orange-500",
//     },
//   ];

//   return (
//     <section
//       id="skills"
//       style={{
//         backgroundColor: darkMode ? "#111827" : "#f9fafb",
//       }}
//       className="py-14 relative overflow-hidden"
//     >
//       <div className="py-14 relative overflow-hidden">
//         <div className="container px-5 py-14 mx-auto">
//           <div className="text-center mb-20" data-aos="fade-up">
//             <h1
//               className="sm:text-4xl text-3xl font-bold title-font mb-4"
//               style={{
//                 color: darkModec ? "white" : "#1f2937",
//               }}
//             >
//               {" "}
//               My
//               <span
//                 style={{
//                   background: "linear-gradient(to right, #f97316, #f59e0b)",
//                   WebkitBackgroundClip: "text",
//                   backgroundClip: "text",
//                   color: " transparent",
//                 }}
//               >
//                 skills
//               </span>
//             </h1>

//             <p
//               className="text-lg max-w-2xl mx-auto leading-relaxed"
//               style={{
//                 color: darkMode ? "#dld5db" : "#4b5563",
//               }}
//             >
//               I have skills in HTML, CSS, and JavaScript and enjoy building
//               responsive and user-friendly web interfaces. I am familiar with
//               Bootstrap and have basic knowledge of React.js. I also understand
//               responsive design, UI basics, and use tools like Git, GitHub, and
//               VS Code. I am a quick learner and continuously improving my
//               frontend skills.
//             </p>
//           </div>

//           <div
//             className="flex flex-wrap -m-4"
//             data-aos="fade-up"
//             data-aos-delay="200"
//           >
//             {skills.map((skill, index) => (
//               <div
//                 key={index}
//                 className="p-4 lg:w-1/4 md:w-1/2 w-full"
//                 data-aos="fade-up"
//                 data-aos-delay={`${300 + index * 100}`}
//               >
//                 <div
//                   style={{
//                     background: darkMode
//                       ? "linear-gradient(to bottom right, #1f2937, #111827)"
//                       : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
//                     borderColor: darkMode ? "#374151" : "#e5e7eb",
//                   }}
//                   className="h-full p-6 rounded-2xl border hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group hover:shadow-[0_0_30px-rgb(255, 165,0,0,0.15)]"
//                 >
//                   <div className="flex items-center mb-6">
//                     <div
//                       style={{
//                         background: darkMode
//                           ? "linear-gradient(to bottom right, #374151, #1f2937)"
//                           : "linear-gradient(to bottom right, #f3f4f6, #e5e7eb)",
//                         borderColor: darkMode ? "#374151" : "#e5e7eb",
//                       }}
//                       className=" w-16 h-16 rounded-xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
//                     >
//                       <img
//                         src={skill.icon}
//                         alt={skill.name}
//                         className="w-full h-full object-contain"
//                       />
//                     </div>
//                     <h3
//                       className="text-2xl font-bold ml-4"
//                       style={{
//                         color: darkMode ? "white" : "#1f2937",
//                       }}
//                     >
//                       {skill.name}
//                     </h3>
//                   </div>

//                   <div className="mb-2 flex justify-between items-center">
//                     <span
//                       className="font-medium"
//                       style={{
//                         color: darkMode ? "#d1d5db" : "#6b7280",
//                       }}
//                     >
//                       Proficiency
//                     </span>

//                     <span
//                       style={{
//                         background:
//                           "linear-gradient(to right, #f97316, #f59e0b)",
//                         WebkitBackgroundClip: "text",
//                         backgroundClip: "text",
//                         color: "transparent",
//                       }}
//                       className="font-bold"
//                     >
//                       {skill.level}%
//                     </span>
//                   </div>
//                   <div
//                     className="w-full rounded-full h-3 overflow-hidden"
//                     style={{
//                       backgroundColor: darkMode ? "#374151" : "#e5e7eb",
//                     }}
//                   >
//                     <div
//                       className={`h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`}
//                       style={{ width: `${skill.level}%` }}
//                     ></div>
//                   </div>
//                   <div
//                     className={`mt-6 pt-4 border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}
//                   >
//                     <div
//                       className="h-1 rounded-full opacity-70 group-hover:w-full transition-all duration-500 w-1/3"
//                       style={{
//                         background:
//                           " linear-gradient(to right, #f97316, #f59e0b)",
//                       }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

// const Skills = ({ darkMode }) => {
//   const skills = [
//     {
//       name: "HTML5",
//       icon: "/image/html.png",
//       level: 95,
//       color: "from-orange-500 to-amber-500",
//     },
//     {
//       name: "CSS3",
//       icon: "/image/css.png",
//       level: 90,
//       color: "from-blue-500 to-cyan-500",
//     },
//     {
//       name: "JavaScript",
//       icon: "/image/JavaScript.png",
//       level: 88,
//       color: "from-yellow-500 to-amber-500",
//     },
//     {
//       name: "React",
//       icon: "/image/React.png",
//       level: 85,
//       color: "from-cyan-500 to-blue-500",
//     },
//     {
//       name: "Bootstrap",
//       icon: "/image/bootstrap.png",
//       level: 95,
//       color: "from-teal-500 to-cyan-500",
//     },
//     {
//       name: "Tailwind CSS",
//       icon: "/image/tailwind.png",
//       level: 95,
//       color: "from-green-500 to-emerald-500",
//     },
//     {
//       name: "Vite",
//       icon: "/image/vite.png",
//       level: 95,
//       color: "from-blue-500 to-indigo-500",
//     },
//     {
//       name: "TypeScript",
//       icon: "/image/ts.png",
//       level: 95,
//       color: "from-red-500 to-orange-500",
//     },
//   ];

//   return (
//     <section
//       id="skills"
//       className="py-14 relative overflow-hidden"
//       style={{ backgroundColor: darkMode ? "#111827" : "#f9fafb" }}
//     >
//       <div className="container px-5 py-14 mx-auto">
//         <div className="text-center mb-20">
//           <h1
//             className="sm:text-4xl text-3xl font-bold mb-4"
//             style={{ color: darkMode ? "white" : "#1f2937" }}
//           >
//             My{" "}
//             <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
//               Skills
//             </span>
//           </h1>
//         </div>

//         <div className="flex flex-wrap -m-4">
//           {skills.map((skill, index) => (
//             <div key={index} className="p-4 lg:w-1/4 md:w-1/2 w-full">
//               <div
//                 className="h-full p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2"
//                 style={{
//                   background: darkMode
//                     ? "linear-gradient(to bottom right, #1f2937, #111827)"
//                     : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
//                   borderColor: darkMode ? "#374151" : "#e5e7eb",
//                 }}
//               >
//                 <div className="flex items-center mb-6">
//                   <img
//                     src={skill.icon}
//                     alt={skill.name}
//                     className="w-14 h-14 object-contain"
//                   />
//                   <h3
//                     className="text-2xl font-bold ml-4"
//                     style={{ color: darkMode ? "white" : "#1f2937" }}
//                   >
//                     {skill.name}
//                   </h3>
//                 </div>

//                 <div className="flex justify-between mb-2">
//                   <span className="text-sm text-gray-500">Proficiency</span>
//                   <span className="font-bold text-orange-500">
//                     {skill.level}%
//                   </span>
//                 </div>

//                 <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
//                   <div
//                     className={`h-full bg-gradient-to-r ${skill.color}`}
//                     style={{ width: `${skill.level}%` }}
//                   ></div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

const Skills = ({ darkMode }) => {
  const skills = [
    {
      name: "HTML5",
      icon: "/image/html.png",
      level: 95,
      color: "from-orange-500 to-amber-500",
    },
    {
      name: "CSS3",
      icon: "/image/css.png",
      level: 90,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "JavaScript",
      icon: "/image/javascript.png",
      level: 88,
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "React",
      icon: "/image/react.png",
      level: 85,
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Bootstrap",
      icon: "/image/bootstrap.png",
      level: 92,
      color: "from-teal-500 to-cyan-500",
    },
    {
      name: "Tailwind CSS",
      icon: "/image/tailwind.png",
      level: 90,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Vite",
      icon: "/image/vite.png",
      level: 75,
      color: "from-blue-500 to-indigo-500",
    },
    {
      name: "TypeScript",
      icon: "/image/ts.png",
      level: 85,
      color: "from-red-500 to-orange-500",
    },
  ];

  return (
    <section
      id="skills"
      style={{ backgroundColor: darkMode ? "#111827" : "#f9fafb" }}
      className="py-14 relative overflow-hidden"
    >
      <div className="container px-5 py-14 mx-auto">
        <div className="text-center mb-20" data-aos="fade-up">
          <h1
            className="sm:text-4xl text-3xl font-bold title-font mb-4"
            style={{ color: darkMode ? "white" : "#1f2937" }}
          >
            My{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              skills
            </span>
          </h1>

          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: darkMode ? "#d1d5db" : "#4b5563" }}
          >
            I have skills in HTML, CSS, and JavaScript and enjoy building
            responsive and user-friendly web interfaces. I am familiar with
            Bootstrap and have basic knowledge of React.js. I also understand
            responsive design, UI basics, and use tools like Git, GitHub, and VS
            Code. I am a quick learner and continuously improving my frontend
            skills.
          </p>
        </div>

        <div
          className="flex flex-wrap -m-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-4 lg:w-1/4 md:w-1/2 w-full"
              data-aos="fade-up"
              data-aos-delay={`${300 + index * 100}`}
            >
              <div
                style={{
                  background: darkMode
                    ? "linear-gradient(to bottom right, #1f2937, #111827)"
                    : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
                  borderColor: darkMode ? "#374151" : "#e5e7eb",
                }}
                className="h-full p-6 rounded-2xl border hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group hover:shadow-[0_0_30px_rgba(255,165,0,0.15)]"
              >
                <div className="flex items-center mb-6">
                  <div
                    style={{
                      background: darkMode
                        ? "linear-gradient(to bottom right, #374151, #1f2937)"
                        : "linear-gradient(to bottom right, #f3f4f6, #e5e7eb)",
                      borderColor: darkMode ? "#374151" : "#e5e7eb",
                    }}
                    className="w-16 h-16 rounded-xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3
                    className="text-2xl font-bold ml-4"
                    style={{ color: darkMode ? "white" : "#1f2937" }}
                  >
                    {skill.name}
                  </h3>
                </div>

                <div className="mb-2 flex justify-between items-center">
                  <span
                    className="font-medium"
                    style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}
                  >
                    Proficiency
                  </span>
                  <span
                    style={{
                      background: "linear-gradient(to right, #f97316, #f59e0b)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                    className="font-bold"
                  >
                    {skill.level}%
                  </span>
                </div>

                <div
                  className="w-full rounded-full h-3 overflow-hidden"
                  style={{ backgroundColor: darkMode ? "#374151" : "#e5e7eb" }}
                >
                  <div
                    className={`h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

                <div
                  className={`mt-6 pt-4 border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}
                >
                  <div
                    className="h-1 rounded-full opacity-70 group-hover:w-full transition-all duration-500 w-1/3"
                    style={{
                      background: "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
