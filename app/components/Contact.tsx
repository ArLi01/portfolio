export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">Contact Me</h2>

        <p className="text-lg text-gray-600 mb-8">
          Have a question or want to work together? Fill out the form below or reach me on GitHub.
        </p>

        {/* Contact Form */}
        <form className="grid grid-cols-1 gap-6 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Subject"
            className="border rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="border rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-600 transition-colors"
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="mt-12 flex justify-center space-x-6">
          <a
            href="https://github.com/ArLi01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-500 font-semibold"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
