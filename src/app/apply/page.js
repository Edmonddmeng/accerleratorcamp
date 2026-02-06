export default function Apply() {
  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-8 pt-24 pb-16">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-8">
          Apply to Young FoundersLab
        </h1>
        <p className="font-sans text-xl text-black/80 leading-relaxed mb-4">
          Join the 2026 Spring Batch of student founders building the future.
        </p>
        <p className="font-sans text-lg text-black/70 leading-relaxed mb-12">
          Program Dates: March 1 - April 24, 2026
        </p>

        <div className="space-y-8">
          <div className="p-10 bg-black text-[#F5F1EB]">
            <h2 className="font-serif text-3xl font-bold mb-6">Ready to Apply?</h2>
            <p className="font-sans text-lg leading-relaxed mb-6">
              We're excited to learn about you and your startup idea. To begin your application,
              please reach out to us for more information and application details.
            </p>
            <p className="font-sans text-lg leading-relaxed mb-8">
              Email us at <span className="font-bold">support@youngfounderslab.com</span> with:
            </p>
            <ul className="space-y-3 font-sans text-lg mb-8 ml-6">
              <li className="flex gap-3">
                <span>→</span>
                <span>Your name and school</span>
              </li>
              <li className="flex gap-3">
                <span>→</span>
                <span>Brief description of your startup idea</span>
              </li>
              <li className="flex gap-3">
                <span>→</span>
                <span>Why you want to join Young FoundersLab</span>
              </li>
            </ul>
            <a
              href="mailto:support@youngfounderslab.com?subject=Young%20FoundersLab%20Application%20Inquiry"
              className="inline-block font-sans text-lg font-medium px-8 py-4 bg-[#F5F1EB] text-black hover:bg-[#F5F1EB]/90 transition-colors duration-200"
            >
              Email Us to Apply
            </a>
          </div>

          <div className="pt-8">
            <h2 className="font-serif text-3xl font-bold mb-6">What to Expect</h2>
            <div className="space-y-6 font-sans text-lg text-black/80 leading-relaxed">
              <p>
                After you reach out, our team will send you detailed application instructions and
                answer any questions you have about the program.
              </p>
              <p>
                Applications are reviewed on a rolling basis, and you'll hear back within two weeks
                of submitting your complete application.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-black/10">
            <h2 className="font-serif text-3xl font-bold mb-6">Questions?</h2>
            <p className="font-sans text-lg text-black/80 leading-relaxed mb-6">
              Check out our <a href="/faq" className="underline hover:opacity-70 transition-opacity">FAQ page</a> for
              answers to common questions, or email us directly at{' '}
              <a
                href="mailto:support@youngfounderslab.com"
                className="font-medium underline hover:opacity-70 transition-opacity"
              >
                support@youngfounderslab.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
