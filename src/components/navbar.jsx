export default function Navbar() {
  return (
    <nav className="w-full p-4 shadow-md bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">Abhishek</h1>

        <div className="hidden md:flex gap-6">
          <a href="#features" className="hover:text-blue-500">Features</a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </div>
      </div>
    </nav>
  );
}
