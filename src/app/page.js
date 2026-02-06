import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[600px] flex items-center justify-center px-8 py-32 bg-cover bg-center"
        style={{backgroundImage: 'url(/360_F_102642850_Mca9lTRDH60DQin39YwCF5Jzd15lcdoo.jpg)'}}
      >
        <div className="relative z-10 max-w-5xl text-center flex flex-col items-center">
          <h1 className="font-serif text-7xl md:text-8xl font-bold leading-none tracking-tight mb-8 text-white">
            Build your startup.<br />
            Before college.
          </h1>
          <p className="font-sans text-xl md:text-2xl text-white/90 max-w-2xl leading-relaxed mb-12">
            Young FoundersLab is a startup incubator for ambitious middle and high school students.
            Turn your ideas into real companies.
          </p>
          <Link
            href="/details"
            className="inline-block font-sans text-lg font-medium px-8 py-4 bg-white text-black hover:bg-white/90 transition-colors duration-200"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-5xl mx-auto px-8 py-24 border-t border-black/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h2 className="font-serif text-5xl font-bold mb-3">8 weeks</h2>
            <p className="font-sans text-lg text-black/70">
              Intensive program with weekly deliverables and expert guidance
            </p>
          </div>
          <div>
            <h2 className="font-serif text-5xl font-bold mb-3">Network Access</h2>
            <p className="font-sans text-lg text-black/70">
              Direct access to founders, engineers, and operators throughout the program
            </p>
          </div>
          <div>
            <h2 className="font-serif text-5xl font-bold mb-3">1:1</h2>
            <p className="font-sans text-lg text-black/70">
              Weekly office hours with founders and industry professionals
            </p>
          </div>
        </div>
      </section>

      {/* Core Value Proposition */}
      <section className="max-w-5xl mx-auto px-8 py-24 border-t border-black/10">
        <h2 className="font-serif text-5xl md:text-6xl font-bold mb-12 leading-tight">
          Walk out with a real company.
        </h2>
        <div className="space-y-6 font-sans text-xl text-black/80 leading-relaxed mb-16">
          <p className="text-2xl font-medium text-black">
            By the end of the camp, every camper creates a company they own, run, and understand completely.
          </p>
          <p>
            No barriers to entry. Everyone can attend. You don't need prior experience—just ambition and commitment.
          </p>
          <p>
            This isn't a class. It's not a simulation. You're building something real that you'll own and operate.
          </p>
        </div>

        <div className="bg-black text-[#F5F1EB] p-10 mb-16">
          <h3 className="font-serif text-3xl font-bold mb-6">What You Leave With</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-lg">
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>A working AI company you own and operate</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Coding skills and technical expertise</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Real users and customer feedback</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Deep understanding of startup operations</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Network of prominent investors and founders</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Experience in every aspect of company building</span>
            </div>
            <div className="flex gap-3">
              <span className="font-bold">→</span>
              <span>Demo day presentation to investors and industry leaders</span>
            </div>
          </div>
        </div>

        <p className="font-sans text-xl text-black/80 leading-relaxed">
          You'll meet and learn from successful entrepreneurs, experienced investors, and industry leaders who've built companies from the ground up. This is your opportunity to understand what it really takes to create something meaningful.
        </p>
      </section>

      {/* What You'll Build Section */}
      <section className="max-w-7xl mx-auto px-8 py-24 border-t border-black/10">
        <h2 className="font-serif text-5xl font-bold mb-16">The Process</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex gap-6 group hover:translate-x-3 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-black text-[#F5F1EB] flex items-center justify-center font-serif font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-black transition-colors">Real products</h3>
                <p className="font-sans text-lg text-black/70 leading-relaxed">
                  Launch a working product with real users. No theoretical projects or homework assignments.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group hover:translate-x-3 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-black text-[#F5F1EB] flex items-center justify-center font-serif font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-black transition-colors">Technical skills</h3>
                <p className="font-sans text-lg text-black/70 leading-relaxed">
                  Learn programming, design, and product development from experienced founders.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group hover:translate-x-3 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-black text-[#F5F1EB] flex items-center justify-center font-serif font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-black transition-colors">Business fundamentals</h3>
                <p className="font-sans text-lg text-black/70 leading-relaxed">
                  Master customer discovery, market validation, and go-to-market strategies that actually work.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group hover:translate-x-3 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-black text-[#F5F1EB] flex items-center justify-center font-serif font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  4
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-black transition-colors">Network</h3>
                <p className="font-sans text-lg text-black/70 leading-relaxed">
                  Connect with like-minded students, mentors, and potential investors.
                </p>
              </div>
            </div>

            <div className="flex gap-6 group hover:translate-x-3 transition-all duration-300 cursor-pointer">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-black text-[#F5F1EB] flex items-center justify-center font-serif font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  5
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-black transition-colors">Ownership mindset</h3>
                <p className="font-sans text-lg text-black/70 leading-relaxed">
                  Learn to think and operate like a founder—making decisions, solving problems, and building for the long term.
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[600px] lg:h-[750px]">
            <img
              src="/pexels-clement-proust-363898785-26600257.jpg"
              alt="Campus environment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-8 py-32 border-t border-black/10">
        <h2 className="font-serif text-5xl md:text-6xl font-bold mb-8">
          Applications now open
        </h2>
        <p className="font-sans text-xl text-black/70 mb-8 max-w-2xl">
          Join the 2026 Spring Batch (March 1 - April 24) of student founders building the future.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/apply"
            className="inline-block font-sans text-lg font-medium px-8 py-4 bg-black text-[#F5F1EB] hover:bg-black/80 transition-colors duration-200"
          >
            Apply Now
          </Link>
          <Link
            href="/schedule"
            className="inline-block font-sans text-lg font-medium px-8 py-4 border-2 border-black hover:bg-black hover:text-[#F5F1EB] transition-all duration-200"
          >
            View Schedule
          </Link>
        </div>
      </section>
    </main>
  );
}
