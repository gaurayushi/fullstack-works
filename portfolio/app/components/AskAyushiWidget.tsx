"use client";

import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn, FaRegEnvelope, FaTimes } from "react-icons/fa";
import { SiGeeksforgeeks } from "react-icons/si";
import { EMAIL_ADDRESS, GFG_URL, GITHUB_URL, LINKEDIN_URL } from "@/data/links";

type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
  showContactLinks?: boolean;
};

const questions = [
  {
    id: "current-work",
    question: "What does Ayushi currently work on?",
    answer:
      "Ayushi works as an Associate Software Engineer, mainly focusing on frontend and mobile application development. She works with React Native, React.js, API integration, UI development, debugging, and production-level feature improvements.",
  },
  {
    id: "tech-stack",
    question: "What is her tech stack?",
    answer:
      "Ayushi works with React.js, React Native, JavaScript, TypeScript, Next.js, Tailwind CSS, Redux Toolkit, REST APIs, Node.js, Express, MongoDB, GitHub, Postman, and Jira.",
  },
  {
    id: "careertrack",
    question: "Tell me about CareerTrack.",
    answer:
      "CareerTrack is Ayushi's privacy-focused Manifest V3 browser extension for job seekers. Built with JavaScript, HTML, CSS, content scripts, DOM detection, and browser storage, it tracks job applications and prevents duplicates. It is live on Microsoft Edge Add-ons.",
  },
  {
    id: "react-native",
    question: "Tell me about her React Native experience.",
    answer:
      "Ayushi has worked on React Native production app features including UI development, API integration, navigation flows, state management, bug fixing, testing support, and release-level improvements.",
  },
  {
    id: "contact",
    question: "How can I contact her?",
    answer:
      "You can contact Ayushi through LinkedIn, GitHub, GeeksforGeeks, or email. Use the links below to open the correct profile or email address.",
    showContactLinks: true,
  },
];

const initialMessages: Message[] = [
  {
    id: "intro",
    role: "assistant",
    text: "Hi, I'm Ayushi's portfolio assistant. You can ask me about her work, projects, tech stack, and experience.",
  },
];

const ContactLinks = () => (
  <div className="mt-3 flex flex-wrap gap-2">
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#120D1B] px-3 py-1.5 text-xs text-white-100 transition-colors hover:border-purple/70 hover:text-white"
    >
      <FaLinkedinIn /> LinkedIn
    </a>
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#120D1B] px-3 py-1.5 text-xs text-white-100 transition-colors hover:border-purple/70 hover:text-white"
    >
      <FaGithub /> GitHub
    </a>
    <a
      href={`mailto:${EMAIL_ADDRESS}`}
      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#120D1B] px-3 py-1.5 text-xs text-white-100 transition-colors hover:border-purple/70 hover:text-white"
    >
      <FaRegEnvelope /> Email
    </a>
    <a
      href={GFG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#120D1B] px-3 py-1.5 text-xs text-white-100 transition-colors hover:border-purple/70 hover:text-white"
    >
      <SiGeeksforgeeks /> GeeksforGeeks
    </a>
  </div>
);

const AskAyushiWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isOpen]);

  const handleQuestion = (item: (typeof questions)[number]) => {
    setMessages((current) => [
      ...current,
      { id: `${item.id}-q-${current.length}`, role: "user", text: item.question },
      {
        id: `${item.id}-a-${current.length}`,
        role: "assistant",
        text: item.answer,
        showContactLinks: item.showContactLinks,
      },
    ]);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[6000] sm:bottom-6 sm:right-6">
      {isOpen ? (
        <div className="w-[calc(100vw-2rem)] max-w-[390px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#08070D]/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-r from-[#241633] via-[#120D1B] to-[#0A1020] px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple/40 bg-[#08070D] text-sm font-bold text-gradient-purple">
                AG
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Ask Ayushi</h2>
                <p className="text-xs text-white-200">Portfolio Assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] text-white-200 transition-colors hover:border-purple/60 hover:text-white"
              aria-label="Close Ask Ayushi chat"
            >
              <FaTimes />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex max-h-[52vh] min-h-72 flex-col gap-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "self-end border border-purple/30 bg-[#241633] text-white"
                    : "self-start border border-white/[0.1] bg-[#120D1B] text-white-100"
                }`}
              >
                {message.text}
                {message.showContactLinks && <ContactLinks />}
              </div>
            ))}
          </div>

          <div className="border-t border-white/[0.08] px-4 py-3">
            <div className="flex flex-wrap gap-2">
              {questions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuestion(item)}
                  className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-left text-xs text-white-200 transition-colors hover:border-purple/70 hover:bg-purple/[0.08] hover:text-white"
                >
                  {item.question}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 rounded-2xl border border-white/[0.12] bg-[#08070D]/90 px-4 py-3 text-left shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-purple/60 hover:shadow-[0_0_40px_rgba(192,132,252,0.22)]"
          aria-label="Open Ask Ayushi chat"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple/40 bg-gradient-to-br from-[#241633] to-[#08070D] text-sm font-bold text-gradient-purple">
            AG
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-white">Ask Ayushi</span>
            <span className="block text-xs text-white-200">Associate Software Engineer</span>
          </span>
        </button>
      )}
    </div>
  );
};

export default AskAyushiWidget;
