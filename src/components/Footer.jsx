// import {
//   FaGithub,
//   FaLinkedin,
//   FaFacebook,
//   FaNetlify,
//   FaTwitter,
// } from "react-icons/fa";

// const Footer = ({ darkMode }) => {
//   const currentYear = new Date().getFullYear();
//   return (
//     <footer
//       style={{
//         background: darkMode
//           ? "linear-linear(to botton, #000000, #111827)"
//           : "linear-linear(to botton, #f3f4f6 #s5s7sb )",
//         borderColor: darkMode ? "#374151" : "#d1d5db",
//       }}
//       className="border-t"
//     >
//       <div className="container mx-auto px-4 py-8 ">
//         <div className="flex flex-col md:flex-row justify-between items-center gap-6">
//           <div className="text-center md:text-left">
//             <h3
//               className="text-2xl font-bold mb-2 text-orange-500 dark:text-white"
//               // style={{
//               //   background: "linear-linear(to right, #f97316, #f59e0b)",
//               //   WebkitBackgroundClip: "text",
//               //   backgroundClip: "text",
//               //   color: "transparent",
//               // }}
//             >
//               Portfolio
//             </h3>
//             <p
//               className="text-sm"
//               style={{
//                 color: darkMode ? "#9ca3af" : "#6b7280",
//               }}
//             >
//               Full Stack Developer & UI/UX Designer
//             </p>
//           </div>

//           <div className="flex gap-4">
//             <a
//               href="#"
//               className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-linear-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-white"
//             >
//               <FaGithub />
//             </a>

//             <a
//               href="#"
//               className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-linear-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-white"
//             >
//               <FaLinkedin />
//             </a>

//             <a
//               href="#"
//               className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-linear-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-white"
//             >
//               <FaTwitter />
//             </a>

//             <a
//               href="#"
//               className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-linear-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-white"
//             >
//               <FaNetlify />
//             </a>

//             <a
//               href="#"
//               className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-linear-to-r hover:from-orange-500 hover:to-amber-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-white"
//             >
//               <FaFacebook />
//             </a>
//           </div>
//           <div className="text-center md:text-right">
//             <p className="text-sm flex items-center justify-end gap-1 text-[#6b7280] dark:text-[#9ca3af]">
//               @ {currentYear} Made With
//               {/* <FaHeart className="text-red-500" /> */}
//               by <span className="mt-1 text-[#f97316]">OualiCode</span>
//             </p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { SiNetlify } from "react-icons/si";
// import FaceBookImg from '../../public/image/'

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: darkMode
          ? "linear-gradient(to bottom, #000000, #111827)"
          : "linear-gradient(to bottom, #f3f4f6, #e5e7eb)",
        borderColor: darkMode ? "#374151" : "#d1d5db",
      }}
      className="border-t"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 text-orange-500">
              Portfolio
            </h3>
            <p
              className="text-sm"
              style={{ color: darkMode ? "#9ca3af" : "#6b7280" }}
            >
              Full Stack Developer & UI/UX Designer
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://github.com/dhasadediksha-creator"
              target="_blank"
              rel="noreferrer"
              className="icon"
            >
              <FaGithub />
            </a>

            <a
              className="icon"
              href="https://www.linkedin.com/in/diksha-dhasade-168a723a5/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin color="#0A66C2" />
            </a>

            {/* <a className="icon">
              <FaTwitter />
            </a> */}

            <a
              className="icon"
              href="https://app.netlify.com/teams/dhasadediksha/projects"
              target="_blank"
              rel="noreferrer"
            >
              <SiNetlify color="#0A66C2" />
            </a>

            <a className="icon">
              <FaFacebook color={darkMode ? "0A66C2" : "#FFFFFF"} />
            </a>
          </div>

          {/* Right */}
          <div className="text-center md:text-right">
            <p className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
              © {currentYear} Made by{" "}
              <span className="text-[#f97316] font-semibold">OualiCode</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
