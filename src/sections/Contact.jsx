"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import React, { memo } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ user_name: "", user_email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Show alert message
  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 4000);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        "service_fp52i0u", // ✅ Your EmailJS Service ID
        "template_kgabrjf", // ✅ Your EmailJS Template ID
        {
          user_name: formData.user_name,
          user_email: formData.user_email,
          message: formData.message,
        },
        "9geBvVCVt0EJ18IVW" // ✅ Your EmailJS Public Key
      );

      setFormData({ user_name: "", user_email: "", message: "" });
      setIsLoading(false);
      showAlertMessage("success", "🎉 Your message has been sent!");
    } catch (error) {
      console.error("Email send error:", error);
      setIsLoading(false);
      showAlertMessage("danger", "⚠️ Something went wrong! Please try again.");
    }
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-b from-black to-violet-700 px-4">

      {/* ✅ Alert */}
      {showAlert && <Alert type={alertType} text={alertMessage} />}

      {/* ✅ Contact Form */}
      <div className="relative z-10 w-full max-w-md p-6 mx-auto rounded-xl bg-black/60 shadow-lg">
        <div className="flex flex-col gap-3 mb-6 text-center">
          <h2 className="text-3xl font-bold text-white">Let's Connect!</h2>
          <p className="text-neutral-300 text-sm">
            Have a project or an idea? Let's collaborate and bring it to life!
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="user_name" className="text-sm text-white mb-1 block">
              Full Name
            </label>
            <input
              id="user_name"
              name="user_name"
              type="text"
              placeholder="John Doe"
              value={formData.user_name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="user_email" className="text-sm text-white mb-1 block">
              Email
            </label>
            <input
              id="user_email"
              name="user_email"
              type="email"
              placeholder="john.doe@email.com"
              value={formData.user_email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-sm text-white mb-1 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Share your thoughts or ideas..."
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 text-lg font-semibold text-white rounded-md bg-gradient-to-r from-purple-500 to-purple-700 hover:scale-105 transition-transform duration-300 ${
              isLoading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {!isLoading ? "Send Message" : "Sending..."}
          </button>
        </form>
      </div>
    </section>
  );
};

export default memo(Contact);
