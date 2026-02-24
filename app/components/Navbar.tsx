export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-white">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          agaam<span className="text-purple-400">.dev</span>
        </h1>

        {/* Menu */}
        <ul className="flex gap-6 text-sm text-gray-300">
          <li>
          <a href="#home" className="hover:text-white transition">Home</a>
          </li>

          <li>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          </li>

          <li>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          </li>

          <li>
           <a href="#about" className="hover:text-white transition">About</a>
          </li>

          <li>
          <a href="#contact" className="hover:text-white transition">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
