'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can apply to Young FoundersLab?",
      answer: "Any middle or high school student with ambition and commitment can apply. You don't need prior experience in startups or programming—just curiosity, drive, and the willingness to commit 10-15 hours per week to the program."
    },
    {
      question: "How long is the program?",
      answer: "Young FoundersLab is an intensive 8-week program. Each week includes office hours, lectures, and demo presentations, culminating in a final demo day where you'll showcase your company in front of a panel of investors, founders, and industry leaders."
    },
    {
      question: "Do I need to have a team to apply?",
      answer: "No. You can apply as an individual or as part of a team of 2-3 students. If you apply individually, we may help match you with other participants who share similar interests."
    },
    {
      question: "What kind of companies do students build?",
      answer: "Students build real AI-powered companies across various industries. The focus is on creating products with real users and revenue potential, not just academic projects."
    },
    {
      question: "Is there any cost to participate?",
      answer: "Yes. The program costs $6,500 for the entire 8-week experience. This includes direct access to founders, engineers, and operators, weekly mentorship, expert lectures, and all program resources."
    },
    {
      question: "What time commitment is required?",
      answer: "Expect to dedicate 10-15 hours per week, including structured sessions (office hours Monday-Thursday, Saturday lectures, Sunday demos) and independent work time on your startup."
    },
    {
      question: "Do I need to know how to code?",
      answer: "No prior coding experience is required. You'll learn technical skills including programming, design, and product development throughout the program from experienced founders."
    },
    {
      question: "Will I own the company I build?",
      answer: "Yes, absolutely. By the end of the camp, you will have created a company that you own, run, and understand completely. We take no equity in your company."
    },
    {
      question: "Where does the program take place?",
      answer: "The program includes both online and in-person components. Office hours and lectures are conducted online, with optional in-person meetups. The final demo day features presentations in front of a panel of investors, founders, and industry leaders."
    },
    {
      question: "What happens after the 8 weeks?",
      answer: "After completing the program, you'll walk away with a working company, coding skills, a network of investors and founders, and the option to continue growing your startup with ongoing support from our alumni network."
    },
    {
      question: "How are applications reviewed?",
      answer: "Applications are reviewed on a rolling basis. We look for curiosity, commitment, and genuine interest in building something real. You'll be notified within two weeks of submitting your application."
    },
    {
      question: "Can international students apply?",
      answer: "Yes! Students from anywhere in the world are welcome to apply. Since much of the program is conducted online, you can participate from any location."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen">
      <section className="max-w-4xl mx-auto px-8 pt-24 pb-16">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-8">
          Frequently Asked Questions
        </h1>
        <p className="font-sans text-xl text-black/80 leading-relaxed mb-16">
          Everything you need to know about Young FoundersLab.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-black/10 pb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left flex justify-between items-start gap-4 py-4 hover:opacity-70 transition-all duration-300 group"
              >
                <h3 className="font-serif text-xl md:text-2xl font-bold pr-8 group-hover:translate-x-1 transition-transform duration-300">
                  {faq.question}
                </h3>
                <span
                  className={`text-3xl font-light flex-shrink-0 mt-1 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : 'rotate-0'
                  }`}
                >
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pb-6 pr-12 pt-2">
                  <p className="font-sans text-lg text-black/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-black text-[#F5F1EB]">
          <h2 className="font-serif text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="font-sans text-lg mb-6">
            We're here to help. Reach out to us and we'll get back to you as soon as possible.
          </p>
          <a
            href="mailto:support@youngfounderslab.com"
            className="inline-block font-sans text-lg font-medium px-8 py-4 bg-[#F5F1EB] text-black hover:bg-[#F5F1EB]/90 transition-colors duration-200"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
