export default function CTA() {
  return (
    <section className="text-center py-10 bg-[#0B0F19]">
      <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
        Start using ChatGPT today
      </h2>

                  <a
    href="https://chatgpt.com/"
    target="_blank"
    rel="noopener noreferrer"
  >

       <button
            className="btn-glow btn-primary px-8 py-3.5 rounded-[13px] text-white font-semibold text-sm tracking-wide hover:scale-[1.04] hover:brightness-110 transition-all duration-300"
          >
        <span className="relative z-10">Start Free</span>
       
        <span className="absolute inset-0 rounded-xl transform scale-95 group-hover:scale-100 transition-all duration-300"></span>
      </button>
      </a>
    </section>
  );
}