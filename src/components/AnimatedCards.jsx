export default function AnimatedCards() {
  const cards = [
    { 
      title: "AI Writing", 
      desc: "Generate blogs, emails, articles, and creative content instantly using ChatGPT AI.", 
      img: "https://images.unsplash.com/photo-1455390582262-044cdead277a",
      link: "https://chat.openai.com/" 
    },
    { 
      title: "Code Assistant", 
      desc: "Write, debug, and optimize code faster with AI suggestions and examples.", 
      img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
      link: "https://chat.openai.com/" 
    },
    { 
      title: "Creative Thinking", 
      desc: "Brainstorm ideas, generate concepts, and improve productivity using AI insights.", 
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998",
      link: "https://chat.openai.com/" 
    },
  ];

  return (
    <section className="py-10 px-8 bg-[#0B0F19]">
      <h2 className="text-4xl md:text-5xl text-center mb-16 font-bold text-white">
        Why Choose ChatGPT?
      </h2>
      <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
        ChatGPT AI provides powerful tools to enhance productivity, creativity, and coding efficiency. Explore what it can do for you below.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:scale-103 transition-transform duration-300 shadow-lg"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            
            <div className="p-6 relative z-10">
              <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
              <p className="text-gray-400 mt-2">{item.desc}</p>

             
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-5 py-2 rounded-xl font-semibold text-white 
                          
                           hover:scale-105 hover:underline transition-all duration-300"
              >
                Explore AI
              </a>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </a>
        ))}
      </div>
    </section>
  );
}