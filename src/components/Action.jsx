export default function Action() {
  return (
    <section className="py-16 md:py-12 px-6 md:px-20 bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div className="text-center md:text-left order-1 md:order-1 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
            Experience AI Like Never Before
          </h2>
          <p className="text-gray-300 mb-4 text-base sm:text-lg md:text-lg">
            ChatGPT AI can understand your tasks, generate solutions instantly, and help you achieve your goals faster.
          </p>
          <p className="text-gray-400 mb-6 text-sm sm:text-base">
            Watch how AI adapts to your workflow and completes tasks effortlessly, helping you save time and boost productivity.
          </p>
                   <a
    href="https://chatgpt.com/use-cases/students/"
    target="_blank"
    rel="noopener noreferrer"
  >
   <button
            className="btn-glow btn-primary px-8 py-3.5 rounded-[13px] text-white font-semibold text-sm tracking-wide hover:scale-[1.04] hover:brightness-110 transition-all duration-300"
          >
  <span className="relative">Try AI Now</span>
</button>
</a>
        </div>

        <div className="flex justify-center relative w-full order-2 md:order-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <video
            src="src/assets/Aivideo.mp4"
            autoPlay
            loop
            muted
            className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 w-full sm:w-11/12 md:w-full max-w-full h-48 sm:h-64 md:h-96 object-cover"
          />
        </div>
      </div>
    </section>
  );
}