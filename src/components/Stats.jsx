import { FaUsers, FaClock, FaHeadset } from "react-icons/fa";

export default function Stats() {
  const stats = [
    { value: "10M+", label: "Users", icon: <FaUsers className="text-3xl mx-auto mb-2 text-white/70" /> },
    { value: "99.9%", label: "Uptime", icon: <FaClock className="text-3xl mx-auto mb-2 text-white/70" /> },
    { value: "24/7", label: "Support", icon: <FaHeadset className="text-3xl mx-auto mb-2 text-white/70" /> },
  ];

  return (
    <section className="py-20 px-6 md:px-20 bg-[#0B0F19] relative">
     
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 blur-3xl -z-10"></div>

      <div className="flex flex-wrap justify-center gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="relative bg-white/5 border border-white/10 rounded-2xl p-8 flex-1 min-w-[250px] max-w-[350px] hover:scale-105 transform transition duration-300"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 text-center">
              {item.value}
            </h3>
            <p className="text-gray-400 text-lg mt-2 text-center">{item.label}</p>

            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-green-400/20 via-blue-400/20 to-purple-400/20 opacity-0 hover:opacity-100 blur-xl transition duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
}