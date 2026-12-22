import { useState } from "react";
import emailjs from 'emailjs-com';
import { RevealOnScroll } from "../RevealOnScroll";
import { EMAIL } from "../../constants";
import { MiniCubes, CONTACT_CUBES } from "../MiniCubes";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    emailjs.sendForm(
      "service_ww8jo4o",
      "template_5e6aa4n",
      e.target,
      "XVmnBxgz4Jh_c1wfC"
    )
    .then(() => {
      setStatus("Message sent. Thank you!");
      setFormData({ name: "", email: "", message: "" });
    })
    .catch(() => setStatus(`That did not send. Please email me at ${EMAIL}.`));
  };

  return (
    <section id="contact" className="relative overflow-hidden w-full bg-gradient-to-br from-white to-blue-50">
      <div aria-hidden="true" className="aurora absolute inset-0" />
      <MiniCubes cubes={CONTACT_CUBES} />
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        {/* Contact Section */}
        <div className="px-4 sm:px-6 lg:px-20  w-full">
          <div className="w-full max-w-2xl mx-auto bg-white/85 p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100 backdrop-blur">
            <RevealOnScroll>
              <div className="w-full">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent text-center">
                  Get In Touch
                </h2>
                <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
                  <div className="relative">
                    <input 
                      type="text"  
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 sm:py-3 text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Name"
                      aria-label="Name"
                      onChange={(e) => setFormData({...formData, name:e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <input 
                      type="email"  
                      id="email" 
                      name="email" 
                      required
                      value={formData.email}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 sm:py-3 text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="example@gmail.com"
                      aria-label="Email"
                      onChange={(e) => setFormData({...formData, email:e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <textarea   
                      id="message" 
                      name="message" 
                      required 
                      value={formData.message}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 sm:py-3 text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your Message..."
                      aria-label="Message"
                      rows="4"
                      onChange={(e) => setFormData({...formData, message:e.target.value})}
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-2 sm:py-3 px-6 rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Send Message
                  </button>
                  <p role="status" className="text-center text-gray-700 empty:hidden">{status}</p>
                </form>
                <p className="mt-6 text-center text-gray-600">
                  Or email me at{" "}
                  <a href={`mailto:${EMAIL}`} className="text-blue-600 font-medium break-words">{EMAIL}</a>
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};