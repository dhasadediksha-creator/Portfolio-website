// import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
// import project1 from "../image/project1.png";
// import project2 from "../image/project2.png";
// import project3 from "../image/project3.png";
// import project4 from "../image/project4.png";
// import project5 from "../image/project5.png";
// import project6 from "../image/project6.png";
// import project7 from "../image/project7.png";
// import project8 from "../image/project8.png";
// import project9 from "../image/project9.png";

// const Projects = () => {
//   const Projects = [
//     {
//       id: 1,
//       title: "HTML & CSS",
//       desc: "HTML & CSS Project1",
//       image: project1,
//       tags: ["Html", "Css"],
//     },
//     {
//       id: 2,
//       title: "HTML & CSS",
//       desc: "HTML & CSS Project2",
//       image: project2,
//       tags: ["Html", "Css"],
//     },
//     {
//       id: 3,
//       title: "EMI Calculator",
//       desc: "HTML, CSS, Javascript project3",
//       image: project3,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 4,
//       title: "Calculator",
//       desc: "HTML, CSS, Javascript project4",
//       image: project4,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 5,
//       title: "Rock, Paper, Scissor",
//       desc: "HTML, CSS, Javascript project5",
//       image: project5,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 6,
//       title: "Portfolio",
//       desc: "HTML, CSS, Javascript project6",
//       image: project6,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 7,
//       title: "E-Commerce",
//       desc: "HTML, CSS, Javascript project7",
//       image: project7,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 8,
//       title: "Icecream-parlour",
//       desc: "HTML & CSS, Javascript project8 ",
//       image: project8,
//       tags: ["Html", "Css", "Javascript"],
//     },
//     {
//       id: 9,
//       title: "Portfolio2",
//       desc: "HTML & CSS, Javascript project9 ",
//       image: project9,
//       tags: ["Html", "Css", "Javascript"],
//     },
//   ];
//   return (
//     <section
//       id="projects"
//       style={{
//         backgroundColor: darkMode ? "#111827" : "#f9fafb",
//       }}
//       className="relative py-24"
//     >
//       <div className="container mx-auto px-4">
//         <div className="text-center  mb-10" data-aos="fade-up">
//           <h2
//             className=" text-3xl sm:text-4xl font-bold mb-3"
//             style={{
//               color: darkMode ? "white" : "#1f2937",
//             }}
//           >
//             My{" "}
//             <span
//               style={{
//                 background: "linear-gradient (to right, #f97316, #f59e0b)",
//                 WebkitBackgroundClip: " text",
//                 backgroundClip: "text",
//                 color: "transparent",
//               }}
//             >
//               Projects
//             </span>
//           </h2>
//           <p
//             className="max-w-xl mx-auto"
//             style={{
//               color: darkMode ? "#d1d5db" : "#6b7280",
//             }}
//           >
//             A showcase of my recent work
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
//           {Projects.map((project, index) => (
//             <div
//               key={project.id}
//               style={{
//                 background: darkMode
//                   ? "linear-gradient (to right, #1f2937, #111827)"
//                   : "linear-gradient (to right, #ffffff, #f59e0b)",
//                 borderColor: darkMode ? "#374151" : "e5e7eb",
//               }}
//               className="group rounded-xl border duration-300 hover:border-orange-500/50 transition-all"
//               data-aos="fadeup"
//               data-aos-delay={index * 100}
//             >
//               <div className="h-36 overflow-hidden rounded-t-xl">
//                 <img
//                   src={project.image}
//                   alt={project.image}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                 />
//               </div>

//               <div className="p-4">
//                 <h3
//                   className="text-lg font-bold mb-2"
//                   style={{
//                     color: darkMode ? "white" : "#1f2937",
//                   }}
//                 >
//                   {project.title}
//                 </h3>

//                 <p
//                   className="text-sm mb-3"
//                   style={{
//                     color: darkMode ? "#d1d5db" : "#6b7280",
//                   }}
//                 >
//                   {project.desc}
//                 </p>

//                 <div className=" flex flex-wrap gap-1.5 mb-4">
//                   {project.tags.map((tag, idx) => (
//                     <span
//                       key={idx}
//                       style={{
//                         backgroundColor: darkMode ? "#374151" : "#f3f4f6",
//                         color: darkMode ? "#d1d5db" : "#4b5563",
//                       }}
//                       className="px-2 py-1 text-xs rounded-full"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="flex gap-2">
//                   <a
//                     href="#"
//                     style={{
//                       backgroundColor: darkMode ? "#374151" : "#f3f4f6",
//                       color: darkMode ? "white" : "#374151",
//                     }}
//                     className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2  text-sm rounded-lg hover:opacity-90 transition-colors"
//                     data-aos="zoom-in"
//                     data-aos-delay="300"
//                   >
//                     <FaGithub className="text-sm" />
//                     <span>Code</span>
//                   </a>
//                   <a
//                     href="#"
//                     style={{
//                       backgroundColor:
//                         "linear-gradient(to right, #f97316, #f59e0b)",
//                     }}
//                     className="inline-flex flex items-center justify-center gap-2 px-7 py-4  text-white text-sm rounded-lg hover:shadow-orange-500/25  transition-all "
//                     data-aos="zoom-in"
//                     data-aos-delay="400"
//                   >
//                     <FaExternalLinkAlt className="text-sm" />
//                     <span>Demo</span>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="text-center mt-10">
//           <a
//             href="#"
//             style={{
//               backgroundColor: "linear-gradient(to right, #f97316, #f59e0b)",
//             }}
//             className="inline-flex flex items-center font-semibold  gap-2 px-7 py-4  text-white text-sm rounded-full hover:shadow-orange-500/25  transition-all "
//             data-aos="zoom-in"
//             data-aos-delay="400"
//           >
//             <FaGithub />
//             <span> View All Project</span>
//             <FaExternalLinkAlt className="text-sm" />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;

import { Code } from "react-feather";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Projects = ({ darkMode = false }) => {
  const projects = [
    {
      id: 1,
      title: "HTML & CSS",
      desc: "A responsive, clean, and user-friendly website built using HTML and CSS.",
      image: "/image/project1.png",
      tags: ["HTML", "CSS"],
      code: "https://github.com/dhasadediksha-creator/practice_project1.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 2,
      title: "HTML & CSS",
      desc: "A simple and modern responsive website designed using HTML and CSS.",
      image: "/image/project2.png",
      tags: ["HTML", "CSS"],
      code: "https://github.com/dhasadediksha-creator/HTML-CSS-Project-2.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 3,
      title: "EMI Calculator",
      desc: "EMI calculator using HTML, CSS, and JavaScript for loan calculation.",
      image: "/image/project3.png",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/dhasadediksha-creator/EMI-Calculator.git",
      demo: "https://diksha-emi-calculator.netlify.app/",
    },
    {
      id: 4,
      title: "Calculator",
      desc: "A calculator built using HTML, CSS, and JavaScript for calculations.",
      image: "/image/project4.png",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/dhasadediksha-creator/EMI-Calculator.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 5,
      title: "Rock Paper Scissors",
      desc: "Rock Paper Scissors game built using HTML, CSS, JavaScript.",
      image: "/image/project5.png",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/dhasadediksha-creator/Rock-Paper-Scissor.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 6,
      title: "Portfolio",
      desc: "Personal portfolio website built using HTML, CSS, and JavaScript.",
      image: "/image/project6.png",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/dhasadediksha-creator/Portfolio-.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 7,
      title: "E-Commerce",
      desc: "E-Commerce website built using HTML, CSS, and JavaScript functionalities.",
      image: "/image/project7.png",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/dhasadediksha-creator/ecommerce.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 8,
      title: "Ice Cream Parlour",
      desc: "Ice Cream Parlour website built with HTML, React, Tailwind CSS, and JavaScript for interactive UI.",
      image: "/image/project8.png",
      tags: ["HTML", "Tailwind CSS", "JavaScript", "React"],
      code: "https://github.com/dhasadediksha-creator/Icecream-Parlour.git",
      demo: "https://project1-demo.netlify.app",
    },
    {
      id: 9,
      title: "Portfolio 2",
      desc: "Personal portfolio website built with HTML, React, Tailwind CSS, and JavaScript.",
      image: "/image/project9.png",
      tags: ["HTML", "tailwind CSS", "JavaScript", "React"],
      code: "https://github.com/dhasadediksha-creator/EMI-Calculator.git",
      demo: "https://portfolio-project-second.netlify.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24"
      style={{ backgroundColor: darkMode ? "#111827" : "#f9fafb" }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: darkMode ? "#fff" : "#1f2937" }}
          >
            My{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Projects
            </span>
          </h2>
          <p style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}>
            A showcase of my recent work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border overflow-hidden"
              style={{
                backgroundColor: darkMode ? "#1f2937" : "#ffffff",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover"
              />

              <div className="p-4">
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: darkMode ? "#fff" : "#1f2937" }}
                >
                  {project.title}
                </h3>

                <p
                  className="text-sm mb-3"
                  style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}
                >
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-full"
                      style={{
                        backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                        color: darkMode ? "#d1d5db" : "#374151",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  {/* <a
                    href={project.demo} 
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm"
                    style={{
                      backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                      color: darkMode ? "#fff" : "#374151",
                    }}
                  >
                    <FaGithub /> Code
                  </a>

                  <a
                    href={project.demo} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm text-white"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                  >
                    <FaExternalLinkAlt /> Demo
                  </a> */}
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm"
                    style={{
                      backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                      color: darkMode ? "#fff" : "#374151",
                    }}
                  >
                    <FaGithub /> Code
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm text-white"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                  >
                    <FaExternalLinkAlt /> Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
