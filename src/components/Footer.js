import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-[#F5F1EB] mt-32">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Young FoundersLab</h3>
            <p className="font-sans text-sm text-[#F5F1EB]/70 leading-relaxed">
              A startup incubator for ambitious middle and high school students building the future.
            </p>
          </div>

          {/* Program */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Program</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link href="/details" className="text-[#F5F1EB]/70 hover:text-[#F5F1EB] transition-colors">
                  Details
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="text-[#F5F1EB]/70 hover:text-[#F5F1EB] transition-colors">
                  Weekly Schedule
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-[#F5F1EB]/70 hover:text-[#F5F1EB] transition-colors">
                  Apply Now
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#F5F1EB]/70 hover:text-[#F5F1EB] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F5F1EB]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-sans text-sm text-[#F5F1EB]/60">
              © 2026 Young FoundersLab. All rights reserved.
            </p>
            <div className="flex gap-6 font-sans text-sm">
              <Link href="/privacy" className="text-[#F5F1EB]/60 hover:text-[#F5F1EB] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-[#F5F1EB]/60 hover:text-[#F5F1EB] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
