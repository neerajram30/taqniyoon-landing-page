import { useState } from "react";
import { Mail, Phone, MapPin, Globe } from "lucide-react" // ✅ lucide icons
export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  return (
    <section className="relative bg-gradient-to-br from-brand-blue via-blue-700 to-teal-700 text-white pt-20 pb-10 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        
        {/* Contact Info (improved UI) */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/20">
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
            Let’s Connect
          </h2>
          <p className="text-gray-200 mb-6">
            Have a project in mind or need expert switchgear solutions?  
            Reach out and we’ll get back to you soon.
          </p>

          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-brand-yellow flex-shrink-0" />
              <span>329, Al Fahidi Heights, Dubai, UAE</span>
            </li>
            <li className="flex items-start gap-3">
              <Globe className="w-6 h-6 text-brand-yellow flex-shrink-0" />
              <span>PO Box: 44320</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-6 h-6 text-brand-yellow flex-shrink-0" />
              <span>+971 58 844 6578, +971 52 108 3644</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-6 h-6 text-brand-yellow flex-shrink-0" />
              <span>
                <a href="mailto:info@taqnivoon.com" className="hover:text-yellow-300 underline">
                  info@taqnivoon.com
                </a>{" "}
                /{" "}
                <a href="mailto:sales@taqnivoon.com" className="hover:text-yellow-300 underline">
                  sales@taqnivoon.com
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <form
          className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            alert("Form submitted!") // placeholder
          }}
        >
          <h3 className="text-xl font-semibold mb-2">Send us a Message</h3>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
          <button
            type="submit"
            className="w-full py-3 bg-brand-yellow text-gray-900 font-semibold rounded-lg shadow hover:bg-yellow-300 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="border-t border-white/20 pt-8 text-center text-sm text-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} TAQNIYOON Technical Services Co. LLC</p>
          <div className="flex space-x-6">
            <a href="#about" className="hover:text-yellow-300">About</a>
            <a href="#services" className="hover:text-yellow-300">Services</a>
            <a href="#projects" className="hover:text-yellow-300">Projects</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </div>
        </div>
      </div>
    </section>
  )
}
