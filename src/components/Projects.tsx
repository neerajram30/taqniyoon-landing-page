const projects = [
  "AL KHOORY SKY GARDEN HOTEL – VFD Control Panels",
  "SEA SAN MARINE SERVICES – Yacht VFD Programming",
  "DANFOSS ENGINEERING JAFZA – Capacitor Banks",
  "WALL HOSTS LLC (AL JADDAF ROTANA) – ABB VFD Installation",
  "BALMIER LAWBIE LLC – MDB for Warehouse",
  "EPFM TECHNICAL SERVICES – Schneider Panel Replacement",
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-12">Projects & Clients</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project}
            className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <p className="text-gray-700 font-medium">{project}</p>
          </div>
        ))}
      </div>
    </section>
  )
}