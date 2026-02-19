import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

  emailjs.sendForm(
  "service_8i6itkt",
  "template_umj73on",
  form.current,
  "4lpvqib6YxlUZSl1G"
)
    .then(() => {
      alert("Message sent successfully!");
      form.current.reset();
    })
    .catch(() => {
      alert("Failed to send message.");
    });
  };

  return (
    <section id="contact" className="bg-gradient-to-r
from-slate-900
via-slate-800
to-slate-900
py-24 px-8">
      
      <h2 className="text-3xl font-bold text-center mb-10">
        Contact Me
      </h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-xl mx-auto space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 rounded-lg
bg-slate-800
border border-slate-700
text-white
focus:border-blue-400
outline-none"

        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full p-3 rounded-lg
bg-slate-800
border border-slate-700
text-white
focus:border-blue-400
outline-none"

        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows="5"
         className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"

        ></textarea>

        <button
          type="submit"
         className="w-full py-3 rounded-lg
bg-blue-500 hover:bg-blue-600
transition"

        >
          Send Message
        </button>
      </form>

      <div className="text-center mt-8 space-x-6">
        <a href="https://www.linkedin.com/in/dhruv-567ba7286/
" target="_blank" className="text-blue-600">
          LinkedIn
        </a>
        <a href="https://github.com/DhruvRA2311003010149" target="_blank" className="text-blue-600">
          GitHub
        </a>
      </div>

    </section>
  );
}

export default Contact;
