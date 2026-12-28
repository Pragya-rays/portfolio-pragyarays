import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, FileText, Mail, MessageCircle } from "lucide-react";

import { contactSections, type ContactAction } from "@/data/contact";

export const metadata: Metadata = {
  title: "Let's talk · Pragya",
  description: "Hire Pragya, work together on a project, or send a fun DM.",
};

const icons = {
  email: Mail,
  resume: FileText,
  call: CalendarDays,
  dm: MessageCircle,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
      <header>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#A6A0A2]">
          Contact
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Let&apos;s talk
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-[#A6A0A2]">
          Pick whichever fits what you have in mind.
        </p>
      </header>

      <div className="mt-12 divide-y divide-[#262626] border-y border-[#262626]">
        {contactSections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="grid scroll-mt-12 gap-6 py-12 md:grid-cols-2 md:gap-12"
          >
            <div>
              <p aria-hidden="true" className="font-mono text-xs text-[#A6A0A2]">
                0{index + 1}
              </p>
              <h2
                id={`${section.id}-title`}
                className="mt-3 text-2xl font-semibold tracking-tight text-balance"
              >
                {section.title}
              </h2>
              <p className="mt-2 leading-7 text-pretty text-[#A6A0A2]">
                {section.description}
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              {section.actions.map((action) => (
                <li key={action.kind}>
                  <Action action={action} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function Action({ action }: { action: ContactAction }) {
  const Icon = icons[action.kind];
  const ready = action.href !== "";

  const content = (
    <>
      <Icon aria-hidden="true" className="size-5 shrink-0 text-[#A6A0A2]" />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{action.label}</span>
        <span className="block text-sm break-words text-[#A6A0A2]">
          {ready ? action.detail : "Coming soon"}
        </span>
      </span>
    </>
  );

  if (!ready) {
    return (
      <div className="flex items-center gap-4 rounded-2xl border border-dashed border-[#2e2e2e] px-4 py-3 text-[#A6A0A2]">
        {content}
      </div>
    );
  }

  const newTab = !action.href.startsWith("mailto:");

  return (
    <a
      href={action.href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-2xl border border-[#2e2e2e] px-4 py-3 text-[#F5F2F0] transition-colors hover:border-[#93032E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2F0]"
    >
      {content}
      <ArrowUpRight
        aria-hidden="true"
        className="size-5 shrink-0 text-[#A6A0A2] transition-colors group-hover:text-[#F5F2F0]"
      />
    </a>
  );
}
