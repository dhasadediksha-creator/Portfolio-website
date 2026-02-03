// import { useState } from "react";
// import { motion } from "framer-motion";

// const Navbar = ({ darkMode }) => {
//   const [activeSection, setActiveSection] = useState("home");

//   const navItems = [
//     { name: "Home", link: "#home" },
//     { name: "About", link: "#about" },
//     { name: "Skills", link: "#skills" },
//     { name: "Projects", link: "#projects" },
//     { name: "Contact", link: "#contact" },
//   ];

//   const lightColor = {
//     navBg: "bg-gradient-to-br from-orange-200 to-white",
//     textPrimary: "text-gray-900",
//     textSecondary: "text-gray-800",
//     textActive: "text-orange-600",
//     indicator: "from-orange-500 to-amber-500",
//   };

//   const darkColor = {
//     navBg: "bg-gradient-to-br from-orange-700 to-black",
//     textPrimary: "text-white",
//     textSecondary: "text-gray-300",
//     textActive: "text-orange-400",
//     indicator: "from-orange-500 to-amber-500",
//   };

//   const colors = darkMode ? darkColor : lightColor;

//   return (
//     <div className="fixed top-4 w-full flex justify-center z-50">
//       <motion.nav
//         initial={{ y: -80 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.5 }}
//         className={`w-full max-w-5xl flex items-center justify-between ${colors.navBg} backdrop-blur-lg rounded-2xl px-6 py-3 shadow-lg`}
//       >
//         {/* Logo */}
//         <span className={`text-xl font-bold ${colors.textPrimary}`}>
//           Portfolio<span className="text-orange-500">.</span>
//         </span>

//         {/* Menu */}
//         <div className="flex items-center space-x-6">
//           {navItems.map((item) => (
//             <a
//               key={item.name}
//               href={item.link}
//               onClick={() => setActiveSection(item.name.toLowerCase())}
//               className="relative"
//             >
//               <motion.span
//                 className={`font-medium transition-colors ${
//                   activeSection === item.name.toLowerCase()
//                     ? colors.textActive
//                     : colors.textSecondary
//                 }`}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 {item.name}
//               </motion.span>

//               {activeSection === item.name.toLowerCase() && (
//                 <motion.div
//                   layoutId="navbar-indicator"
//                   className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r ${colors.indicator}`}
//                 />
//               )}
//             </a>
//           ))}
//         </div>

//         <div className=" flex items-center space-x-2">
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             onClick={toggleDarkMode}
//             className={`p-2 rounded-full ${
//               darkMode ? "bg-gray-700" : "bg-gray-200"
//             } transition-colors`}
//             aria-label={
//               darkMode ? "Switch to light mode" : "Switch to dark mode"
//             }
//           >
//             {darkMode ? (
//               <Sun className="w-5 h-5 text-yellow-300" />
//             ) : (
//               <Moon className="w-5 h-5 text-gray-700" />
//             )}
//           </motion.button>

//           <motion.a
//             href="#contact"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className={`hidden lg:block px-6 py-2 font-semibold rounded-full bg-linear-to-r ${colors.button}
//           text-white shadow-md hover:shadow-lg transition-shadow`}
//           >
//             Hire Me
//           </motion.a>
//         </div>
//         {/* mobile menu button */}
//         <div className=" flex lg:hidden items-center space-x-4 px-2">
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={() => setIsMenuOpen(!setIsMenuOpen)}
//             className={`p-2 rounded-lg ${
//               darkMode ? "bg-gray-700" : "bg-gray-200"
//             }`}
//           >
//             {isMenuOpen ? (
//               <X
//                 className={`w-5 h-5 ${
//                   darkMode ? "text-white" : "text-gray-700"
//                 }`}
//               />
//             ) : (
//               <Menu
//                 className={`w-5 h-5 ${
//                   darkMode ? "text-white" : "text-gray-700"
//                 }`}
//               />
//             )}
//           </motion.button>
//         </div>

//         {isMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//             className={`adsolute top-full left-0 right-0 mt-2 lg:hidden ${
//               darkMode ? "bg-gray-900/95" : "bg-white/95"
//             }backdrop-blur-lg rounded-xl shadow-lg border ${
//               darkMode ? "border-gray-700" : "border-gray-200"
//             }`}
//           >
//             <div className="px-4 py-3 space-y-2">
//               {navItems.map((item) => (
//                 <a
//                   key={item.name}
//                   href={item.link}
//                   onClick={() => handleNavClick(item.name)}
//                   className="block"
//                 >
//                   <motion.div
//                     whileHover={{ x: 5 }}
//                     className={`py-3 px-4 rounded-lg text-center${
//                       activeSection === item.name.toLowerCase()
//                         ? dark
//                           ? "bg-gray-800"
//                           : "bg-white-50"
//                         : ""
//                     }`}
//                   >
//                     <span
//                       className={`font-medium ${
//                         activeSection === item.name.toLowerCase()
//                           ? colors.textActive
//                           : colors.textSecondary
//                       }`}
//                     >
//                       {item.name}
//                     </span>
//                   </motion.div>
//                 </a>
//               ))}

//               <motion.a
//                 hidden="#contact"
//                 cnClick={() => setIsMenuOpen(false)}
//                 whileTap={{ scale: 0.95 }}
//                 className={`block py-3 text-center font-semibold rounded-lg bg-linear-to-r ${colors.button}`}
//               >
//                 Hire Me
//               </motion.a>
//             </div>
//           </motion.div>
//         )}
//       </motion.nav>
//     </div>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Menu, X } from "react-feather";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const lightColor = {
    navBg: "bg-gradient-to-br from-orange-200 to-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-800",
    textActive: "text-orange-600",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const darkColor = {
    navBg: "bg-gradient-to-br from-orange-700 to-black",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    textActive: "text-orange-400",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const colors = darkMode ? darkColor : lightColor;

  const handleNavClick = (itemName) => {
    setActiveSection(itemName.toLowerCase());
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed top-4 w-full flex justify-center z-50">
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-5xl flex items-center justify-between ${colors.navBg} backdrop-blur-lg rounded-2xl px-6 py-3 shadow-lg`}
      >
        {/* Logo */}
        <span className={`text-xl font-bold ${colors.textPrimary}`}>
          Portfolio<span className="text-orange-500">.</span>
        </span>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => handleNavClick(item.name)}
              className="relative"
            >
              <motion.span
                className={`font-medium transition-colors ${
                  activeSection === item.name.toLowerCase()
                    ? colors.textActive
                    : colors.textSecondary
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.span>

              {activeSection === item.name.toLowerCase() && (
                <motion.div
                  layoutId="navbar-indicator"
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r ${colors.indicator}`}
                />
              )}
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-2">
          {/* Dark Mode Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleDarkMode}
            className={`p-2 rounded-full hadow-md hover:shadow-lg transition-shadow ${
              darkMode ? "bg-gray-700" : "bg-gray-200"
            } transition-colors`}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-300" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </motion.button>

          {/* Hire Me Desktop */}
          <motion.a
            href="#skills"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`hidden lg:block px-6 py-2 font-semibold rounded-full bg-gradient-to-r ${colors.button} text-white shadow-md hover:shadow-lg transition-shadow`}
          >
            Hire Me
          </motion.a>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden ml-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}
            >
              {isMenuOpen ? (
                <X
                  className={`w-5 h-5 ${darkMode ? "text-white" : "text-gray-700"}`}
                />
              ) : (
                <Menu
                  className={`w-5 h-5 ${darkMode ? "text-white" : "text-gray-700"}`}
                />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className={`absolute top-full left-0 right-0 mt-2 lg:hidden ${
              darkMode ? "bg-gray-900/95" : "bg-white/95"
            } backdrop-blur-lg rounded-xl shadow-lg border ${darkMode ? "border-gray-700" : "border-gray-200"} z-40`}
          >
            <div className="px-4 py-3 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => handleNavClick(item.name)}
                  className="block"
                >
                  <motion.div
                    whileHover={{ x: 5 }}
                    className={`py-3 px-4 rounded-lg text-center ${
                      activeSection === item.name.toLowerCase()
                        ? darkMode
                          ? "bg-gray-800"
                          : "bg-gray-50"
                        : ""
                    }`}
                  >
                    <span
                      className={`font-medium ${
                        activeSection === item.name.toLowerCase()
                          ? colors.textActive
                          : colors.textSecondary
                      }`}
                    >
                      {item.name}
                    </span>
                  </motion.div>
                </a>
              ))}

              <motion.a
                href="#skills"
                onClick={() => setIsMenuOpen(false)}
                whileTap={{ scale: 0.95 }}
                className={`block py-3 text-center font-semibold rounded-lg bg-gradient-to-r ${colors.button} text-white`}
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
