"use client";

import MotionSection from "./MotionSection";

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <MotionSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
        </MotionSection>

        <MotionSection className="bg-dark rounded-xl border border-gray-800 p-8 sm:p-10">
          <div className="space-y-4 text-gray-400 leading-relaxed">
            <p className="text-lg">
              Hi, I&apos;m{" "}
              <span className="text-white font-semibold">Huy</span>.
            </p>
            <p>
              I&apos;m a frontend developer specializing in React and Next.js. I
              enjoy building fast, scalable and user-friendly web applications.
            </p>
            <p>
              With a passion for clean code and great user experiences, I focus
              on creating websites that are not only functional but also
              visually appealing and performant.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m exploring new technologies,
              contributing to open source, or learning about the latest web
              development trends.
            </p>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
