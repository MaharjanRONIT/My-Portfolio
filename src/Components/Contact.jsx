import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const YOUR_SERVICE_ID = "service_y50xdbl";
const YOUR_TEMPLATE_ID = "template_fvbzupb";
const YOUR_PUBLIC_KEY = "BbgZSlg1vVvBknI-J";

const initialForm = { from_name: "", from_email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.from_name || !form.from_email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        YOUR_SERVICE_ID,
        YOUR_TEMPLATE_ID,
        formRef.current,
        YOUR_PUBLIC_KEY,
      );
      setStatus("success");
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-surface">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-40 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-2">
            Get In Touch
          </p>
          <h2 className="text-4xl font-bold text-primary">Contact Me</h2>
          <p className="text-muted mt-3 text-sm max-w-md mx-auto">
            Have a project in mind or just want to say hi? My inbox is open.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left — Contact info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">
                Let's build something together
              </h3>
              <p className="text-secondary text-sm leading-relaxed">
                I'm currently open to freelance projects, collaborations, and
                full-time opportunities. Based in Kathmandu but work remotely.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                {
                  label: "Email",
                  value: "ronit.maharjan003@gmail.com",
                  emoji: "✉️",
                },
                { label: "Location", value: "Kathmandu, Nepal", emoji: "📍" },
                { label: "Availability", value: "Open to work", emoji: "🟢" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-2xl">{item.emoji}</span>
                  <div>
                    <p className="text-xs text-muted font-medium">
                      {item.label}
                    </p>
                    <p className="text-sm text-primary font-semibold">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com/MaharjanRONIT",
                  icon: <FaGithub size={18} />,
                  hoverColor:
                    "hover:bg-gray-900 hover:text-white hover:border-gray-900",
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/ronitmaharjannp/",
                  icon: <FaLinkedin size={18} />,
                  hoverColor:
                    "hover:bg-blue-600 hover:text-white hover:border-blue-600",
                },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 border border-base text-secondary rounded-full transition-all duration-200 group ${link.hoverColor}`}
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {link.icon}
                  </span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-card border border-base rounded-2xl p-8 shadow-sm">
            {/* Success message */}
            {status === "success" ? (
              <div className="text-center py-12 space-y-3">
                <div className="text-5xl">🎉</div>
                <h3 className="text-lg font-bold text-primary">
                  Message Sent!
                </h3>
                <p className="text-sm text-muted">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-sm font-semibold text-indigo-500 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="from_name"
                    value={form.from_name}
                    onChange={handleChange}
                    placeholder="Ronit Maharjan"
                    className="w-full px-4 py-3 rounded-xl border border-base bg-base text-primary text-sm placeholder:text-muted focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="from_email"
                    value={form.from_email}
                    onChange={handleChange}
                    placeholder="ronit@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-base bg-base text-primary text-sm placeholder:text-muted focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Hi Ronit, I'd like to work with you on..."
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-base bg-base text-primary text-sm placeholder:text-muted focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition resize-none"
                  />
                </div>

                {/* Error message */}
                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again.
                  </p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3 bg-indigo-500 text-white text-sm font-semibold rounded-xl hover:bg-indigo-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
