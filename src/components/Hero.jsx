// const Hero = ({ darkMode }) => {
//   const socialIcons = [
//     { icon: "/image/instagram.png", alt: "instagram" },
//     { icon: "/image/github.png", alt: "github" },
//     { icon: "/image/youtube.png", alt: "youtube" },
//   ];

//   const darkTheme = {
//     textPrimary: "text-white",
//     textSecondary: "text-gray-300",
//     buttonSecondary:
//       "text-white border-2 border-orange-500 hover:bg-orange-600",
//     decorativeCircle: "bg-orange-500 opacity-10",
//   };

//   const lightTheme = {
//     textPrimary: "text-gray-900",
//     textSecondary: "text-gray-700",
//     buttonSecondary:
//       "text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white",
//     decorativeCircle: "bg-orange-400 opacity-20",
//   };

//   const theme = darkMode ? darkTheme : lightTheme;

//   return (
//     <div className="relative overflow-hidden min-h-screen flex flex-col">
//       <section
//         id="home"
//         data-aos="fade-up"
//         data-aos-delay="250"
//         className="body-font z-10"
//       >
//         <div className="container mx-auto flex px-4 sm:px-8 lg:px-14 py-12 lg:py-32 flex-col lg:flex-row items-center justify-between lg:mt-0 mt-14">
//           <div className="lg:w-1/2 w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0">
//             {/* Social Icons */}
//             <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6 sm:mb-7 w-full">
//               {socialIcons.map((social, index) => (
//                 <a
//                   key={index}
//                   href="#"
//                   target="_blank"
//                   rel="noreferrer"
//                   data-aos-delay={400 + index * 100}
//                   className="transform hover:scale-110 transition-transform duration-300"
//                 >
//                   <img
//                     src={social.icon}
//                     alt={social.alt}
//                     className={`w-8 h-8 sm:w-10 sm:h-10 object-contain ${
//                       darkMode ? "" : "brightness-75"
//                     }`}
//                   />
//                 </a>
//               ))}
//             </div>

//             <h1
//               className={`title-font text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
//               data-aos="fade-up"
//               data-aos-delay="500"
//             >
//               Hi I'm Diksha
//             </h1>

//             <p
//               className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
//               data-aos="fade-up"
//               data-aos-delay="600"
//             >
//               I am Frontend Developer skilled in HTML, CSS, JavaScript and React
//               {/* JS. Focus on building responsive, user-friendly and visually
//               appealing web applications. */}
//             </p>

//             <div className="w-full pt-4 sm:pt-6">
//               <div
//                 className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4"
//                 data-aos="fade-up"
//                 data-aos-delay="700"
//               ></div>
//             </div>
//           </div>

//           <div
//             className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center"
//             data-aos="fade-left"
//             data-aos-delay="400"
//           >
//             <div className="relative w-4/5 lg:w-full">
//               <div className="relative overflow-hidden">
//                 <img
//                   src="/image/girl.png"
//                   alt=" girl Image"
//                   className=" w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         <div
//           className={`absolute -top-20 -left-20 w-40 h-40 sm:w-64 sm:h-64 ${theme.decorativeCircle} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000 hidden sm:block`}
//         ></div>
//       </section>
//     </div>
//   );
// };

// export default Hero;
import { FaLinkedin, FaGithub } from "react-icons/fa";
import DownloadCv from "./DownloadCv";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/diksha-dhasade-168a723a5/",
      color: "#0A66C2", // LinkedIn Blue
    },
    {
      icon: <FaGithub />,
      link: "https://github.com/dhasadediksha-creator",
      color: darkMode ? "#d1d5db" : "#ffffff", // GitHub Black/Grey
    },
    // {
    //   icon: <FaYoutube />,
    //   link: "https://www.youtube.com/@your-channel-name",
    //   color: "#FF0000", // YouTube Red
    // },
  ];

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    decorativeCircle: "bg-orange-500 opacity-10",
  };

  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-700",
    decorativeCircle: "bg-orange-400 opacity-20",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="body-font z-10"
      >
        <div className="container mx-auto flex px-4 sm:px-8 lg:px-14 py-12 lg:py-32 flex-col lg:flex-row items-center justify-between mt-14 lg:mt-0">
          {/* LEFT CONTENT */}
          <div className="lg:w-1/2 w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0">
            {/* SOCIAL ICONS */}
            <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6 sm:mb-7 w-full">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  className="transform hover:scale-110 transition-transform duration-300"
                >
                  <div
                    style={{ color: social.color }}
                    className="text-2xl sm:text-3xl hover:text-orange-500 transition-colors"
                  >
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>

            {/* HEADING */}
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Hi, I'm Diksha
            </h1>

            {/* DESCRIPTION */}
            <p
              className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              I am a Frontend Developer skilled in HTML, CSS, JavaScript, React
              and Tailwind css .
            </p>

            {/* Download CV button  */}
            <div>
              <DownloadCv link="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https%3A%2F%2Fdocs.google.com%2Fdocument%2Fd%2F1nt0ykFLS2vap7hTRYJZrT" />
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative w-4/5 lg:w-full">
              <img
                src="/image/girl.png"
                alt="Profile"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* DECORATIVE CIRCLE */}
        <div
          className={`absolute -top-20 -left-20 w-40 h-40 sm:w-64 sm:h-64 ${theme.decorativeCircle} rounded-full blur-3xl animate-pulse hidden sm:block`}
        ></div>
      </section>
    </div>
  );
};

export default Hero;
