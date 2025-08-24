import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gray-50 py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          The Future of Manufacturing with{" "}
          <span className="text-brand-blue">Latest Technology</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
          Expert tech to elevate your manufacturing. Let’s take your business
          further.
        </p>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <a
            href="#contact"
            className="px-6 py-3 bg-brand-blue text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition"
          >
            Get Started
          </a>
          <a
            href="#demo"
            className="px-6 py-3 bg-white text-gray-900 border border-gray-300 font-semibold rounded-xl shadow hover:bg-gray-100 transition"
          >
            Try Demo
          </a>
        </div>

        {/* Rating */}
        {/* <div className="flex justify-center items-center gap-2 mb-12 text-sm">
          <div className="flex text-yellow-400 text-lg">★★★★★</div>
          <span className="font-medium text-gray-800">5.0</span>
          <span className="text-gray-500">from 80+ reviews</span>
        </div> */}

        {/* Feature Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {/* Card 1: Mockup Image */}
          <div className="p-4 bg-white rounded-2xl shadow flex flex-col items-center">
            <div className="w-full h-40 relative rounded-xl overflow-hidden mb-4">
              <Image
                src="/mockups/mockup-2.jpeg" // ✅ local file in /public/mockups/
                alt="Panel mockup"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-sm font-medium">
              100+ Esteemed Clients
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-brand-blue text-white rounded-2xl shadow flex flex-col justify-center text-center">
            <p className="text-2xl font-bold mb-2">1951+</p>
            <p className="text-sm">Total Projects</p>
            <p className="text-xs text-green-300">+126 this month</p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-green-50 rounded-2xl shadow flex flex-col justify-center text-center">
            <p className="text-2xl font-bold mb-2">6+</p>
            <p className="text-sm">Years of Dedicated Service</p>
          </div>

          {/* Card 4: Mockup Image */}
          <div className="p-4 bg-white rounded-2xl shadow flex flex-col items-center">
            <div className="w-full h-40 relative rounded-xl overflow-hidden mb-4">
              <Image
                src="/mockups/mockup-1.jpeg" // ✅ local file
                alt="Industrial mockup"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-center text-sm font-medium">
              Achieve Optimal Efficiency & Productivity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
