export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-8 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Copyright */}
        <p className="text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} Arwin Ligouri M. Sian. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex space-x-6">
          <a
            href="https://github.com/ArLi01"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/arwin-ligouri-sian"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Optional quick links */}
      <div className="mt-4 text-center text-sm text-gray-400">
        <a href="#home" className="hover:text-blue-500 mx-2">Home</a>|
        <a href="#skills" className="hover:text-blue-500 mx-2">Skills</a>|
        <a href="#projects" className="hover:text-blue-500 mx-2">Projects</a>|
        <a href="#contact" className="hover:text-blue-500 mx-2">Contact</a>
      </div>
    </footer>
  );
}
