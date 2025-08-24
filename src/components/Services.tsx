const services = [
  { title: "LV Panels", desc: "PCCs, MCCs, DBs built to international standards." },
  { title: "ATS Panels", desc: "Automatic transfer switch solutions up to 3200A." },
  { title: "Automation Panels", desc: "PLC/GRMS based advanced control systems." },
  { title: "Capacitor Banks", desc: "Energy efficiency and reactive power management." },
  { title: "Retrofitting", desc: "Upgrade legacy systems with modern efficiency." },
  { title: "Special Purpose", desc: "Custom panels for cranes, hydraulics, and more." },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center mb-12">Our Products & Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((s) => (
          <div key={s.title} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="h-12 w-12 mb-4 bg-brand-blue/10 rounded-lg flex items-center justify-center text-brand-blue font-bold">
              ⚡
            </div>
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
