export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">

      {/* Navbar */}
      <nav className="sticky top-0 bg-black/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-8 py-5">
          <div className="text-xl font-medium tracking-[0.2em] uppercase">
            The 30 Minutes
          </div>
          <div className="space-x-10 text-xs tracking-[0.3em] uppercase text-white/60">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#why" className="hover:text-white transition">Why Us</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-14 text-center">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-7xl font-bold leading-tight mb-6 tracking-tight">
            Recruitment.
            <span className="block text-white/90">Reimagined.</span>
          </h1>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-5"></div>
          <p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto">
            Strategic recruitment and workforce advisory for ambitious Indian enterprises seeking precision, discretion and long term impact.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-14 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-8">
          <h2 className="text-3xl font-bold tracking-wide mb-5">About</h2>
          <p className="text-base text-white/60 leading-loose">
            The 30 Minutes partners with forward thinking organizations to deliver refined hiring solutions. Our methodology blends speed with structured evaluation, ensuring every placement strengthens leadership depth and organizational capability.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-14 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center tracking-wide mb-5">Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Lateral & Bulk Hiring",
              "Executive Search",
              "Outsourced HR Support",
            ].map((service, index) => (
              <div
                key={index}
                className="p-6 bg-white/[0.03] rounded-xl border border-white/5 hover:border-amber-400/40 transition duration-300 flex items-center justify-center text-center"
              >
                <h3 className="text-sm tracking-[0.2em] uppercase text-white/80">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="py-14 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center tracking-wide mb-5">Why Us</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Structured Screening Process",
              "Industry Specific Recruiters",
              "Fast Turnaround Time",
              "Transparent Communication",
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-white/[0.03] rounded-xl border border-white/5 hover:border-amber-400/40 transition duration-300"
              >
                <p className="text-sm tracking-wide text-white/70 uppercase text-center">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center px-8">
          <h2 className="text-3xl font-bold tracking-wide mb-6">Contact</h2>
          <div className="space-y-2 text-white/60 mb-6 text-sm tracking-wide">
            <p>Services@the30minutes.com</p>
            <p>+91 8795881858</p>
            <p>Gurugram, Haryana - 122003</p>
          </div>

          <form className="space-y-5 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 bg-white/[0.04] border border-white/5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-amber-400/40 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 bg-white/[0.04] border border-white/5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-amber-400/40 transition"
            />
            <input
              type="tel"
              placeholder="Your Contact Number"
              className="w-full p-4 bg-white/[0.04] border border-white/5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-amber-400/40 transition"
            />
            <textarea
              placeholder="Your Requirement"
              rows={4}
              className="w-full p-4 bg-white/[0.04] border border-white/5 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-amber-400/40 transition"
            />
            <button
              type="submit"
              className="w-full py-4 bg-amber-400 text-black rounded-lg hover:bg-amber-300 transition text-sm tracking-[0.2em] uppercase"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs tracking-widest text-white/40 border-t border-white/5">
        © {new Date().getFullYear()} The 30 Minutes. All rights reserved.
      </footer>

    </div>
  );
}
