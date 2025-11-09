export default function Features() {
  const features = [
    {
      title: "Fully Responsive",
      desc: "Your website adapts beautifully to mobile, tablet, and desktop screens.",
    },
    {
      title: "Clean UI",
      desc: "Modern, clean, and easy-to-read sections with smooth spacing.",
    },
    {
      title: "API Integration",
      desc: "Built-in contact form with validation and API support.",
    },
  ];

  return (
    <section id="features" className="w-full py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="p-6 bg-white rounded-xl shadow hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
