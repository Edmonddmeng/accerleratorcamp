export default function Privacy() {
  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-8 pt-24 pb-16">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-8">
          Privacy Policy
        </h1>
        <p className="font-sans text-lg text-black/60 mb-16">
          Last Updated: February 6, 2026
        </p>

        <div className="space-y-12 font-sans text-lg text-black/80 leading-relaxed">
          {/* Introduction */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Introduction</h2>
            <p>
              Young FoundersLab ("we," "our," or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you visit our website and participate in our program.
            </p>
          </div>

          {/* Information We Collect */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold mb-2 text-black">Personal Information</h3>
                <p>We may collect personal information that you voluntarily provide to us when you:</p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                  <li>Apply to our program</li>
                  <li>Contact us via email</li>
                  <li>Register for events or activities</li>
                  <li>Participate in our program</li>
                </ul>
                <p className="mt-2">
                  This information may include your name, email address, phone number, school information,
                  grade level, and information about your startup idea.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold mb-2 text-black">Usage Information</h3>
                <p>
                  We may automatically collect certain information about your device and how you interact
                  with our website, including IP address, browser type, operating system, and pages visited.
                </p>
              </div>
            </div>
          </div>

          {/* How We Use Your Information */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
              <li>Process and evaluate applications</li>
              <li>Communicate with you about the program</li>
              <li>Provide program services and support</li>
              <li>Send important updates and announcements</li>
              <li>Improve our website and program offerings</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          {/* Information Sharing */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Information Sharing and Disclosure</h2>
            <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
              <li>With your consent</li>
              <li>With program mentors and guest speakers (only information necessary for program delivery)</li>
              <li>With service providers who assist in operating our program</li>
              <li>To comply with legal obligations or protect our rights</li>
              <li>In connection with a business transaction (merger, acquisition, etc.)</li>
            </ul>
          </div>

          {/* Data Security */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal
              information. However, no method of transmission over the internet or electronic storage
              is 100% secure, and we cannot guarantee absolute security.
            </p>
          </div>

          {/* Minors' Privacy */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Minors' Privacy</h2>
            <p>
              Our program is designed for middle and high school students. If you are under 18 years of age,
              you must have permission from a parent or guardian before providing any personal information
              to us. We encourage parents and guardians to be involved in their children's online activities.
            </p>
          </div>

          {/* Your Rights */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information (subject to legal obligations)</li>
              <li>Opt-out of marketing communications</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, please contact us at support@youngfounderslab.com.
            </p>
          </div>

          {/* Cookies */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Cookies and Tracking</h2>
            <p>
              We may use cookies and similar tracking technologies to track activity on our website
              and hold certain information. You can instruct your browser to refuse all cookies or
              to indicate when a cookie is being sent.
            </p>
          </div>

          {/* Third-Party Links */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the
              privacy practices of these external sites. We encourage you to review their privacy policies.
            </p>
          </div>

          {/* Changes to Privacy Policy */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes
              by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="font-serif text-3xl font-bold mb-4 text-black">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <div className="mt-4 p-6 bg-black/5">
              <p className="font-medium">Young FoundersLab</p>
              <p>Email: support@youngfounderslab.com</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
