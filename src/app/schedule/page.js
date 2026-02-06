export default function Schedule() {
  const scheduleItems = [
    {
      title: "Weekly Office Hours",
      days: "Monday - Thursday",
      duration: "2 hours per session",
      description: "Guided worktime with mentors available online. Get help on your product, technical challenges, or strategy.",
      type: "worktime"
    },
    {
      title: "Weekly Lectures",
      days: "Saturday",
      duration: "2 hours",
      description: "Deep work day with focused lectures on key startup topics: product development, user acquisition, fundraising, and more.",
      type: "lecture"
    },
    {
      title: "Weekly Demo Day",
      days: "Sunday",
      duration: "4 hours",
      description: "Present your progress, receive feedback, and review deliverables. A time to showcase what you've built and learn from peers. The final week's demo day takes place in front of a panel of investors, founders, and industry leaders.",
      type: "demo"
    },
    {
      title: "Weekly Deliverable Review",
      days: "Sunday",
      duration: "Included in Demo Day",
      description: "Structured review of your weekly goals and deliverables with mentors and peers.",
      type: "review"
    },
    {
      title: "Weekly Guest Speakers",
      days: "Varies",
      duration: "1 hour",
      description: "One guest speaker per week—successful founders, investors, and industry experts sharing their insights and experiences.",
      type: "speaker"
    }
  ];

  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-8 pt-24 pb-16">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-8">
          Weekly Schedule
        </h1>
        <p className="font-sans text-xl text-black/80 leading-relaxed mb-16">
          A structured program designed to help you make consistent progress every week.
        </p>

        {/* Overview */}
        <div className="mb-16 p-8 bg-black text-[#F5F1EB]">
          <h2 className="font-serif text-3xl font-bold mb-4">Time Commitment</h2>
          <p className="font-sans text-lg leading-relaxed">
            Expect to dedicate <span className="font-bold">10-15 hours per week</span> to the program.
            This includes structured sessions (office hours, lectures, demos) and independent work time
            on your startup.
          </p>
        </div>

        {/* Schedule Breakdown */}
        <div className="space-y-8 mb-20">
          {scheduleItems.map((item, index) => (
            <div
              key={index}
              className="border-t border-black/10 pt-8 first:border-t-0 first:pt-0 hover:translate-x-2 transition-transform duration-200"
            >
              <div className="mb-4">
                <h3 className="font-serif text-3xl font-bold mb-2">{item.title}</h3>
                <div className="flex gap-6 font-sans text-sm font-medium text-black/60">
                  <span>{item.days}</span>
                  <span>•</span>
                  <span>{item.duration}</span>
                </div>
              </div>
              <p className="font-sans text-lg text-black/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Weekly Flow */}
        <div className="border-t border-black/10 pt-16 mb-20">
          <h2 className="font-serif text-4xl font-bold mb-8">Typical Week</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Monday</div>
              <div className="font-sans text-lg text-black/80">Office Hours - Worktime & mentorship</div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Tuesday</div>
              <div className="font-sans text-lg text-black/80">Office Hours - Guided worktime online</div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Wednesday</div>
              <div className="font-sans text-lg text-black/80">Office Hours - Worktime & support</div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Thursday</div>
              <div className="font-sans text-lg text-black/80">Office Hours - Final push before weekend</div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Friday</div>
              <div className="font-sans text-lg text-black/80">Independent work day</div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Saturday</div>
              <div className="font-sans text-lg text-black/80">
                <span className="font-bold">Lecture Day</span> - 2hr deep dive into key topics
              </div>
            </div>
            <div className="flex gap-6">
              <div className="font-serif text-xl font-bold w-32 flex-shrink-0">Sunday</div>
              <div className="font-sans text-lg text-black/80">
                <span className="font-bold">Demo Day</span> - Presentations, feedback, and deliverable review (4 hours)
              </div>
            </div>
          </div>
        </div>

        {/* What to Expect */}
        <div className="border-t border-black/10 pt-16">
          <h2 className="font-serif text-4xl font-bold mb-8">What to Expect</h2>
          <div className="space-y-6 font-sans text-lg text-black/80 leading-relaxed">
            <p>
              Our schedule is designed to provide structure while giving you flexibility to work on
              what matters most for your startup. Office hours are available throughout the week
              when you need guidance.
            </p>
            <p>
              Saturday lectures provide deep dives into essential topics, and Sunday demo days create
              accountability and momentum. You'll present your progress every week and receive direct
              feedback from mentors and peers.
            </p>
            <p>
              Guest speakers rotate weekly, bringing diverse perspectives from successful founders,
              investors, and operators who have built and scaled companies.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
