// const Contact = ({ darkMode }) => {
//   return (
//     <section
//       id="contact"
//       style={{ backgroundColor: darkMode ? "#111827" : "#f9fafb" }}
//       className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-8 sm:mb-10 md:mb-12" data-aos="fade-up">
//           <h2
//             className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
//             style={{ color: darkMode ? "white" : "#1f2937" }}
//           >
//             Get In{" "}
//             <span
//               style={{
//                 background: "linear-gradient(to right, #f97316, #f59e0b)",
//                 WebkitBackgroundClip: "text",
//                 backgroundClip: "text",
//                 color: "transparent",
//               }}
//             >
//               Touch
//             </span>
//           </h2>
//           <p
//             className="text-base sm:text-lg md:text-xl"
//             style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}
//           >
//             Let's discuss your project
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
//           {/* Image */}
//           <div
//             className="flex justify-center order-2 lg:order-1"
//             data-aos="fade-right"
//           >
//             <img
//               src="/image/girl.png"
//               alt="Contact"
//               className="w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto object-contain"
//             />
//           </div>

//           {/* Form */}
//           <form
//             style={{
//               background: darkMode
//                 ? "linear-gradient(to right, #1f2937, #111827)"
//                 : "linear-gradient(to right, #ffffff, #f9fafb)",
//               borderColor: darkMode ? "#374151" : "#e5e7eb",
//             }}
//             className="rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 border shadow-lg order-1 lg:order-2"
//             data-aos="fade-left"
//           >
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
//               <input
//                 type="text"
//                 placeholder="First Name"
//                 style={{
//                   backgroundColor: darkMode ? "#374151" : "#faede3",
//                   borderColor: darkMode ? "#4b5563" : "#d1d5db",
//                   color: darkMode ? "white" : "#1f2937",
//                 }}
//                 className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
//                 required
//               />
//               <input
//                 type="text"
//                 placeholder="Last Name"
//                 style={{
//                   backgroundColor: darkMode ? "#374151" : "#faede3",
//                   borderColor: darkMode ? "#4b5563" : "#d1d5db",
//                   color: darkMode ? "white" : "#1f2937",
//                 }}
//                 className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
//                 required
//               />
//             </div>

//             <input
//               type="email"
//               placeholder="Email Address"
//               style={{
//                 backgroundColor: darkMode ? "#374151" : "#faede3",
//                 borderColor: darkMode ? "#4b5563" : "#d1d5db",
//                 color: darkMode ? "white" : "#1f2937",
//               }}
//               className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-4"
//               required
//             />

//             <input
//               type="tel"
//               placeholder="Phone Number"
//               style={{
//                 backgroundColor: darkMode ? "#374151" : "#faede3",
//                 borderColor: darkMode ? "#4b5563" : "#d1d5db",
//                 color: darkMode ? "white" : "#1f2937",
//               }}
//               className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-4"
//               required
//             />

//             <textarea
//               rows="4"
//               placeholder="Your Message"
//               style={{
//                 backgroundColor: darkMode ? "#374151" : "#faede3",
//                 borderColor: darkMode ? "#4b5563" : "#d1d5db",
//                 color: darkMode ? "white" : "#1f2937",
//               }}
//               className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all mb-3 sm:mb-6 resize-none"
//               required
//             ></textarea>

//             <button
//               type="submit"
//               style={{
//                 background: "linear-gradient(to right, #f97316, #f59e0b)",
//               }}
//               className="w-full py-2 sm:py-3 text-white font-semibold rounded-lg text-sm sm:text-base hover:shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import { useState } from "react";

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (formData.firstName.trim() === "") {
      newErrors.firstName = "First Name is required";
    }

    if (formData.lastName.trim() === "") {
      newErrors.lastName = "Last Name is required";
    }

    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10 digit phone number";
    }

    if (formData.message.trim() === "") {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submitted:", formData);
      alert("Form submitted successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrors({});
    }
  };

  return (
    <section
      id="contact"
      style={{ backgroundColor: darkMode ? "#111827" : "#f9fafb" }}
      className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12" data-aos="fade-up">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
            style={{ color: darkMode ? "white" : "#1f2937" }}
          >
            Get In{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Touch
            </span>
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl"
            style={{ color: darkMode ? "#d1d5db" : "#6b7280" }}
          >
            Let's discuss your project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
          {/* Image */}
          <div
            className="flex justify-center order-2 lg:order-1"
            data-aos="fade-right"
          >
            <img
              src="/image/girl.png"
              alt="Contact"
              className="w-full max-w-xs sm:max-w-sm lg:max-w-md h-auto object-contain"
            />
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              background: darkMode
                ? "linear-gradient(to right, #1f2937, #111827)"
                : "linear-gradient(to right, #ffffff, #f9fafb)",
              borderColor: darkMode ? "#374151" : "#e5e7eb",
            }}
            className="rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 border shadow-lg order-1 lg:order-2"
            data-aos="fade-left"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div>
                <input
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{
                    backgroundColor: darkMode ? "#374151" : "#faede3",
                    borderColor: darkMode ? "#4b5563" : "#d1d5db",
                    color: darkMode ? "white" : "#1f2937",
                  }}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <input
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{
                    backgroundColor: darkMode ? "#374151" : "#faede3",
                    borderColor: darkMode ? "#4b5563" : "#d1d5db",
                    color: darkMode ? "white" : "#1f2937",
                  }}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div className="mb-3 sm:mb-4">
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                style={{
                  backgroundColor: darkMode ? "#374151" : "#faede3",
                  borderColor: darkMode ? "#4b5563" : "#d1d5db",
                  color: darkMode ? "white" : "#1f2937",
                }}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-3 sm:mb-4">
              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={{
                  backgroundColor: darkMode ? "#374151" : "#faede3",
                  borderColor: darkMode ? "#4b5563" : "#d1d5db",
                  color: darkMode ? "white" : "#1f2937",
                }}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            <div className="mb-3 sm:mb-6">
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                style={{
                  backgroundColor: darkMode ? "#374151" : "#faede3",
                  borderColor: darkMode ? "#4b5563" : "#d1d5db",
                  color: darkMode ? "white" : "#1f2937",
                }}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-none"
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
              }}
              className="w-full py-2 sm:py-3 text-white font-semibold rounded-lg text-sm sm:text-base hover:shadow-lg hover:shadow-orange-500/25 hover:scale-[1.02] transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
