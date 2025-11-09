import heroImage from "../assets/black-panther.jpg";

export default function Hero() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">

        {/* Left text section */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Build fast, deliver beautifully
          </h1>

          <p className="text-gray-600 mt-4 md:text-lg">
            We create modern, responsive websites with high-quality UI and performance.
          </p>

          <div className="mt-6 flex gap-4">
            <a href="#contact" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Contact Us
            </a>

            <a href="#features" className="border px-6 py-3 rounded-lg hover:bg-gray-100">
              Learn More
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img 
            src={heroImage} 
            alt="Hero" 
            className="w-full h-auto rounded-xl shadow-md object-cover"
          />
        </div>

      </div>
    </section>
  );
}
