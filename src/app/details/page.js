export default function Details() {
  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-8 pt-24 pb-16">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-8">
          Program Details
        </h1>
        <p className="font-sans text-xl text-black/80 leading-relaxed mb-16">
          Everything you need to know about Young FoundersLab.
        </p>

        {/* Program Structure */}
        <div className="mb-20">
          <h2 className="font-serif text-4xl font-bold mb-6">Program Structure</h2>
          <div className="p-6 bg-black text-[#F5F1EB] mb-8">
            <p className="font-serif text-2xl font-bold mb-2">2026 Spring Batch</p>
            <p className="font-sans text-xl">March 1 - April 24, 2026</p>
          </div>
          <div className="space-y-6 font-sans text-lg text-black/80 leading-relaxed">
            <p>
              Young FoundersLab is an 8-week intensive program designed to help middle and high school
              students transform their ideas into working startups. We provide structure, mentorship,
              and resources to help you succeed.
            </p>
            <p>
              Each week includes office hours with experienced founders, deep work sessions, guest
              lectures from industry leaders, and demo presentations where you'll showcase your progress.
            </p>
          </div>
        </div>

        {/* What We Provide */}
        <div className="mb-20 border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">What We Provide</h2>
          <div className="space-y-10">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-3">Network Access</h3>
              <p className="font-sans text-lg text-black/80 leading-relaxed">
                Direct access to founders, engineers, and operators throughout the program.
                Connect with experienced professionals who've built and scaled companies.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold mb-3">Mentorship</h3>
              <p className="font-sans text-lg text-black/80 leading-relaxed">
                Weekly 1:1 office hours with successful founders and industry experts.
                Get direct feedback on your product, strategy, and execution.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold mb-3">Network</h3>
              <p className="font-sans text-lg text-black/80 leading-relaxed">
                Join a community of ambitious student founders. Access to our alumni network,
                investor connections, and industry partners.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold mb-3">Resources</h3>
              <p className="font-sans text-lg text-black/80 leading-relaxed">
                Technical workshops, design resources, legal templates, and access to essential
                tools for building and launching your startup.
              </p>
            </div>
          </div>
        </div>

        {/* Program Investment */}
        <div className="mb-20 border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">Program Investment</h2>
          <div className="p-8 bg-black text-[#F5F1EB]">
            <p className="font-serif text-3xl font-bold mb-4">$6,500</p>
            <p className="font-sans text-lg leading-relaxed">
              The program costs $6,500 for the entire 8-week experience. This includes direct access to founders,
              engineers, and operators, weekly 1:1 mentorship, expert lectures, technical resources, and everything
              you need to build and launch your startup. You maintain 100% ownership of your company.
            </p>
          </div>
        </div>

        {/* Who Should Apply */}
        <div className="mb-20 border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">Who Should Apply</h2>
          <div className="space-y-6 font-sans text-lg text-black/80 leading-relaxed">
            <p>
              We're looking for ambitious middle and high school students who are serious about
              building something real. You don't need prior experience in startups or programming—just
              curiosity, drive, and commitment to the program.
            </p>
            <p className="font-bold text-black">
              Ideal candidates are:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Curious and eager to learn</li>
              <li>Willing to commit 10-15 hours per week</li>
              <li>Comfortable with ambiguity and experimentation</li>
              <li>Ready to receive and act on feedback</li>
              <li>Excited to work with a team</li>
            </ul>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20 border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">Timeline</h2>
          <div className="space-y-6">
            <div className="flex gap-8">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Week 1-2</div>
              <div className="font-sans text-lg text-black/80">
                Ideation, validation, and customer discovery
              </div>
            </div>
            <div className="flex gap-8">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Week 3-5</div>
              <div className="font-sans text-lg text-black/80">
                Building your MVP and getting first users
              </div>
            </div>
            <div className="flex gap-8">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Week 6-7</div>
              <div className="font-sans text-lg text-black/80">
                Iteration based on user feedback and growth
              </div>
            </div>
            <div className="flex gap-8">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Week 8</div>
              <div className="font-sans text-lg text-black/80">
                Final demo day and presentations in front of a panel of investors, founders, and industry leaders
              </div>
            </div>
          </div>
        </div>

        {/* Guest Speakers */}
        <div className="mb-20 border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-4">Guest Speakers</h2>
          <p className="font-serif text-2xl text-black/70 mb-2">2026 Spring Batch Guest Speakers</p>
          <p className="font-sans text-lg text-black/60 mb-8">March 1 - April 24, 2026</p>
          <p className="font-sans text-lg text-black/80 leading-relaxed mb-10">
            Learn from successful founders, investors, and industry leaders who've built companies from the ground up.
          </p>

          <div className="space-y-6">
            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Tim Connors</h3>
              <p className="font-sans text-base text-black/90 mb-2">Founder, PivotNorth Capital | 3x Midas Seed List</p>
              <p className="font-sans text-sm text-black/70 mb-1">
                Backed Zipline ($4.2B), Chime (unicorn), Looker (acquired by Google)
              </p>
              <p className="font-sans text-sm text-black/60">
                MS Stanford, MBA Harvard, BS Notre Dame
              </p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Jack Fan</h3>
              <p className="font-sans text-base text-black/90 mb-2">Researcher at Kempner Institute, Forward-deployed at ThirdLayer (YC W25)</p>
              <p className="font-sans text-sm text-black/60">
                Harvard Computer Science
              </p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Jeff Chou</h3>
              <p className="font-sans text-base text-black/90 mb-2">VP of AI at Capital One, MIT Postdoc</p>
              <p className="font-sans text-sm text-black/60">
                PhD Berkeley, MS Berkeley, BS Berkeley
              </p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Alex Liu</h3>
              <p className="font-sans text-base text-black/90 mb-2">Co-founder at Korso.ai (YC-backed)</p>
              <p className="font-sans text-sm text-black/60">
                BS Notre Dame
              </p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Liam Redmond</h3>
              <p className="font-sans text-base text-black/90 mb-2">Founder, Yelo</p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Billy Carney & Drew Braaten</h3>
              <p className="font-sans text-base text-black/90 mb-2">Media and News, RocaNews</p>
              <p className="font-sans text-sm text-black/60">
                Billy: BS Notre Dame
              </p>
            </div>

            <div className="border-l-4 border-black pl-6 py-3 hover:translate-x-2 transition-transform duration-200">
              <h3 className="font-serif text-xl font-bold mb-1">Joshua Chen</h3>
              <p className="font-sans text-base text-black/90 mb-2">Incoming Latham & Watkins Associate</p>
              <p className="font-sans text-sm text-black/60">
                University of Chicago Law School
              </p>
            </div>
          </div>
        </div>

        {/* Application Process */}
        <div className="border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">Application Process</h2>
          <div className="space-y-6 font-sans text-lg text-black/80 leading-relaxed">
            <p>
              Applications are reviewed on a rolling basis. We accept applications from individuals
              and teams of 2-3 students.
            </p>
            <p className="font-bold text-black">
              Application includes:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Short written responses about your idea and motivation</li>
              <li>A brief video introduction</li>
              <li>Links to previous projects (if any)</li>
            </ul>
            <p>
              We'll notify you within two weeks of your application. Accepted teams will be
              invited to an orientation session before the program starts.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
