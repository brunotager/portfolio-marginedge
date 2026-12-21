"use client";

import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";

export default function AboutPage() {
  return (
    <main id="main-content" className="flex flex-col">
      <section className="relative px-6 md:px-12 pt-32 pb-24 max-w-6xl mx-auto w-full flex flex-col justify-start">
        {/* Content Section */}
        <div className="flex flex-col max-w-3xl w-full">
            
            {/* Intro section */}
            <h1 className="mb-6 text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] tracking-normal font-semibold text-brand-text">
              <span className="block md:inline">Designing for Results. </span>
              <span className="block md:inline">Eliminating Friction.</span>
            </h1>
            <p className="mb-12 text-[18px] leading-[28px] text-brand-text font-medium">
              Whether it’s a consumer mobile app or a complex AI workflow, my goal is the same: I remove the friction between a user’s intention and their end goal.
            </p>

            {/* The Athlete Mindset section */}
            <h2 className="mb-6 text-2xl md:text-[32px] font-semibold text-brand-text">The Athlete Mindset</h2>
            <p className="mb-12 text-[16px] leading-[24px] text-brand-text/75">
              I grew up in competitive sports. It taught me that talent is the baseline, but effort is the leverage. I don’t wonder if I’m good at something; I practice until I am. I bring this same discipline to product design, treating every project as a practice of continuous refinement until the system satisfies the customer.
            </p>

            {/* The Career Logic section */}
            <h2 className="mb-6 text-2xl md:text-[32px] font-semibold text-brand-text">The Career Logic</h2>
            <div className="text-[16px] leading-[24px] text-brand-text/75 flex flex-col mb-12 space-y-4">
              <p>
                I’ve navigated three careers to reach this point, each one adding a layer to how I build products today:
              </p>
              <ul className="list-outside list-disc pl-6 space-y-3">
                <li><strong className="text-brand-text font-semibold">Product Development:</strong> I move quickly from user insight to a shipped product, working as a strategic partner to engineering to ensure the final result is as functional as it is thoughtful.</li>
                <li><strong className="text-brand-text font-semibold">Strategic Communications:</strong> At firms like the Walker Marchant Group, I learned that clarity is a requirement, not a preference. If a message is cluttered, people don&apos;t act.</li>
                <li><strong className="text-brand-text font-semibold">Operations &amp; Hospitality:</strong> Running businesses like Politics &amp; Prose and Honeys taught me that trust is built in the details. I design products that respect the user&apos;s time and build the loyalty required for them to return.</li>
              </ul>
            </div>

            {/* Core Principles section */}
            <h2 className="mb-6 text-2xl md:text-[32px] font-semibold text-brand-text">Core Principles</h2>
            <ul className="list-outside list-disc pl-6 space-y-3 mb-12 text-[16px] leading-[24px] text-brand-text/75">
              <li><strong className="text-brand-text font-semibold">Strategic Performance:</strong> I bridge the gap between business objectives and user needs, ensuring every feature is a deliberate choice that leads to a measurable outcome.</li>
              <li><strong className="text-brand-text font-semibold">Retention through Visible Progress:</strong> I design products that make user effort legible, turning initial curiosity into the long-term commitment that drives lifetime value.</li>
              <li><strong className="text-brand-text font-semibold">Calm Systems:</strong> I build high-trust environments where the interface never becomes a barrier to the user&apos;s goals.</li>
            </ul>

            {/* What I Care About section */}
            <section className="w-full bg-brand-bg border border-border-light rounded-[16px] p-8 md:p-12 mb-12">
              <h2 className="mb-6 text-2xl md:text-[32px] font-semibold text-brand-text">What I Care About</h2>
              <p className="text-[16px] leading-[24px] text-brand-text/75">
                I focus on products that change people&apos;s lives. I&apos;ve always believed that you get back what you put into this world. That&apos;s why I hold myself to the same standard I&apos;d want from the people building the products I rely on.
              </p>
            </section>

            {/* CTA */}
            <div className="flex items-center gap-6 w-full">
              <Button href="/#work">Case Studies</Button>
              <div className="flex flex-col items-start">
                <CopyEmail />
                <p className="text-brand-text/65 font-medium text-[13px] mt-2">
                  I respond the same day
                </p>
              </div>
            </div>

          </div>
      </section>
    </main>
  );
}
