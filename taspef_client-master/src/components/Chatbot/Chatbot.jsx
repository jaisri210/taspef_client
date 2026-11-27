import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  FileText,
  Home,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import "./Chatbot.css";
import {
  CATEGORIES,
  LOGO_SRC,
  UI,
  findBestMatch,
  getEntry,
  getFollowUps,
  pickLang,
} from "./chatbotData";

const INITIAL_MESSAGES = [{ id: 1, role: "bot", kind: "welcome" }];

function AiGirlSpeakingIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="tzc-avatar-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tzcAiBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
        <linearGradient id="tzcAiAccent" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="url(#tzcAiBg)" />
      {/* Shoulders / outfit */}
      <path
        d="M9 37C10.2 31.5 14.5 29 20 29C25.5 29 29.8 31.5 31 37"
        fill="url(#tzcAiAccent)"
      />
      {/* Hair back */}
      <path
        d="M11 20C11 13.8 14.8 9.5 20 9.5C25.2 9.5 29 13.8 29 20V26.5C29 27.5 28 28.2 27 28H13C12 28.2 11 27.5 11 26.5V20Z"
        fill="#1e293b"
      />
      {/* Neck */}
      <rect x="17.5" y="25.5" width="5" height="4.5" rx="2" fill="#fed7aa" />
      {/* Face */}
      <circle cx="20" cy="20" r="6.8" fill="#ffedd5" />
      {/* Hair bangs */}
      <path
        d="M13.2 18.5C13.8 14.2 16.8 12 20.5 12C24.2 12 26.5 14.5 26.8 18.2C24.8 16.6 22.8 16 20 16.5C17.2 17 15.2 17.5 13.2 18.5Z"
        fill="#1e293b"
      />
      {/* Eyes */}
      <circle cx="17.6" cy="20.2" r="0.95" fill="#0f172a" />
      <circle cx="22.4" cy="20.2" r="0.95" fill="#0f172a" />
      {/* Speaking mouth */}
      <ellipse cx="20" cy="23.2" rx="1.7" ry="1.25" fill="#ef4444" />
      <path d="M18.9 23.1H21.1" stroke="#fff" strokeWidth="0.6" strokeLinecap="round" />
      {/* AI Headset */}
      <path
        d="M12.6 19.5C12.6 14.5 15.9 10.8 20 10.8C24.1 10.8 27.4 14.5 27.4 19.5"
        stroke="url(#tzcAiAccent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="11.2" y="18.2" width="2.5" height="4.4" rx="1.2" fill="url(#tzcAiAccent)" />
      <rect x="26.3" y="18.2" width="2.5" height="4.4" rx="1.2" fill="url(#tzcAiAccent)" />
      {/* Mic boom */}
      <path d="M12.5 22.4C13 24.4 15.2 25.2 17.4 24.7" stroke="#0284c7" strokeWidth="1.2" strokeLinecap="round" />
      {/* Speaking waves */}
      <path d="M31.2 15.2C32.4 16.4 32.4 18.4 31.2 19.6" stroke="#0284c7" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M33.4 13.4C35.3 15.4 35.3 19.4 33.4 21.4" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Chatbot() {
  const { i18n } = useTranslation();
  const lang = pickLang(i18n.language);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [logoFailed, setLogoFailed] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  const nextId = useRef(2);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Resolves a { en, ta, hi } object to the active language (English fallback).
  const tr = (value) => (value ? value[lang] || value.en || "" : "");

  // Keep the start of the newest bot response in view so its content is visible without scrolling up.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const botRows = el.querySelectorAll(".tzc-row--bot");
    const target = botRows[botRows.length - 1] || el.lastElementChild;
    if (target) {
      el.scrollTop = Math.max(0, target.offsetTop - 14);
    }
  }, [messages, open]);

  // Escape closes the window.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Focus the input on desktop only, so phones do not pop the keyboard open.
  useEffect(() => {
    if (open && window.matchMedia("(min-width: 640px)").matches) {
      inputRef.current?.focus();
    }
  }, [open]);

  const push = (...items) => {
    const stamped = items.map((item) => ({ ...item, id: nextId.current++ }));
    setMessages((prev) => [...prev, ...stamped]);
  };

  const askEntry = (entry, userText) => {
    push(
      { role: "user", text: userText },
      { role: "bot", kind: "entry", entryId: entry.id },
    );
  };

  const handleCategory = (cat) => {
    const entry = getEntry(cat.entryId);
    if (entry) askEntry(entry, cat.label);
  };

  const handleFollowUp = (entry) => askEntry(entry, entry.question);

  const handleMenu = () => {
    push(
      { role: "user", text: UI.backToMenu },
      { role: "bot", kind: "menu" },
    );
  };

  const handleReset = () => {
    nextId.current = 2;
    setMessages(INITIAL_MESSAGES);
    setInput("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = input.trim();
    if (!query) return;
    setInput("");
    const match = findBestMatch(query);
    push(
      { role: "user", text: query },
      match
        ? { role: "bot", kind: "entry", entryId: match.id }
        : { role: "bot", kind: "fallback" },
    );
  };

  // Close the sheet after navigating on phones so the page is visible.
  const handleNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  };

  const renderLogo = (className) =>
    logoFailed ? (
      <span className={`${className} tzc-logo-fallback`} aria-hidden="true">
        T
      </span>
    ) : (
      <img
        className={className}
        src={LOGO_SRC}
        alt=""
        onError={() => setLogoFailed(true)}
      />
    );

  const renderLink = (link) => {
    if (link.type === "pdf") {
      return (
        <a
          key={link.href}
          className="tzc-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileText size={14} aria-hidden="true" />
          {tr(link.label)}
        </a>
      );
    }
    return (
      <Link
        key={link.to}
        className="tzc-link"
        to={link.to}
        onClick={handleNavigate}
      >
        <ArrowRight size={14} aria-hidden="true" />
        {tr(link.label)}
      </Link>
    );
  };

  const renderMessage = (message, isLast) => {
    if (message.role === "user") {
      return (
        <div key={message.id} className="tzc-row tzc-row--user">
          <div className="tzc-bubble tzc-bubble--user">
            {typeof message.text === "string" ? message.text : tr(message.text)}
          </div>
        </div>
      );
    }

    const entry = message.kind === "entry" ? getEntry(message.entryId) : null;
    const menuChips = CATEGORIES.map((cat) => ({
      key: cat.id,
      label: tr(cat.label),
      run: () => handleCategory(cat),
    }));

    let text = tr(UI.welcome);
    let links = [];
    let chips = menuChips;

    if (entry) {
      text = tr(entry.answer);
      links = entry.links;
      chips = getFollowUps(entry.id).map((followUp) => ({
        key: followUp.id,
        label: tr(followUp.question),
        run: () => handleFollowUp(followUp),
      }));
    } else if (message.kind === "fallback") {
      text = tr(UI.fallback);
    } else if (message.kind === "menu") {
      text = tr(UI.menuPrompt);
    }

    return (
      <div key={message.id} className="tzc-row tzc-row--bot">
        <span className="tzc-avatar tzc-avatar--bot">
          <AiGirlSpeakingIcon />
        </span>
        <div className="tzc-bot-col">
          <div className="tzc-bubble tzc-bubble--bot">{text}</div>

          {links.length > 0 && (
            <div className="tzc-links">{links.map(renderLink)}</div>
          )}

          {isLast && (
            <>
              {entry && chips.length > 0 && (
                <p className="tzc-hint">{tr(UI.moreHint)}</p>
              )}
              <div className="tzc-chips">
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="tzc-chip"
                    onClick={chip.run}
                  >
                    {chip.label}
                  </button>
                ))}
                {entry && (
                  <button
                    type="button"
                    className="tzc-chip tzc-chip--menu"
                    onClick={handleMenu}
                  >
                    <Home size={13} aria-hidden="true" />
                    {tr(UI.backToMenu)}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="tzc-root fixed bottom-5 right-5 z-[60]">
      <section
        className={`tzc-window${open ? " tzc-window--open" : ""}`}
        role="dialog"
        aria-label={tr(UI.title)}
        aria-hidden={!open}
      >
        <header className="tzc-header">
          <span className="tzc-avatar tzc-avatar--header">
            {renderLogo("tzc-avatar-img")}
          </span>
          <div className="tzc-header-text">
            <p className="tzc-title">{tr(UI.title)}</p>
            <p className="tzc-subtitle">{tr(UI.subtitle)}</p>
          </div>
          <button
            type="button"
            className="tzc-icon-btn"
            onClick={handleReset}
            aria-label={tr(UI.reset)}
            title={tr(UI.reset)}
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="tzc-icon-btn"
            onClick={() => setOpen(false)}
            aria-label={tr(UI.close)}
            title={tr(UI.close)}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div
          className="tzc-messages"
          ref={listRef}
          role="log"
          aria-live="polite"
        >
          {messages.map((message, index) =>
            renderMessage(message, index === messages.length - 1),
          )}
        </div>

        <form className="tzc-form" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            className="tzc-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={tr(UI.placeholder)}
            aria-label={tr(UI.placeholder)}
            maxLength={200}
            autoComplete="off"
          />
          <button
            type="submit"
            className="tzc-send"
            aria-label={tr(UI.send)}
            disabled={!input.trim()}
          >
            <Send size={16} aria-hidden="true" />
          </button>
        </form>
      </section>

      <button
        type="button"
        className="tzc-launcher"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? tr(UI.close) : tr(UI.open)}
        aria-expanded={open}
      >
        {!open && <span className="tzc-launcher-ring" aria-hidden="true" />}
        {open ? (
          <X size={26} aria-hidden="true" />
        ) : (
          <>
            {renderLogo("tzc-launcher-logo")}
            <span className="tzc-launcher-badge" aria-hidden="true">
              <MessageCircle size={11} />
            </span>
          </>
        )}
      </button>
    </div>
  );
}

export default Chatbot;
