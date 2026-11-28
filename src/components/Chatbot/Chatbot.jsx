import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  FileText,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import "./Chatbot.css";
import {
  AVATAR_SRC,
  LOGO_SRC,
  UI,
  pickLang,
} from "./chatbotData";
import { CHAT_API_URL } from "../../services/api";

const INITIAL_MESSAGES = [{ id: 1, role: "bot", kind: "welcome" }];

function Chatbot() {
  const { i18n } = useTranslation();
  const lang = pickLang(i18n.language);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [avatarSrc, setAvatarSrc] = useState(AVATAR_SRC);
  const [logoFailed, setLogoFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);

  const nextId = useRef(2);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const retryStateRef = useRef({ count: 0, lastQuery: null, lastMessageId: null });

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

  const handleReset = () => {
    nextId.current = 2;
    setMessages(INITIAL_MESSAGES);
    setInput("");
    retryStateRef.current = { count: 0, lastQuery: null, lastMessageId: null };
  };

  const askAI = async (query, messageId, isRetry = false) => {
    if (isLoading && !isRetry) return;
    setIsLoading(true);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, language: lang }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const isTransient = response.status >= 500 || response.status === 429 || response.status === 0;
        if (isTransient && !isRetry && retryStateRef.current.count === 0) {
          retryStateRef.current = { count: 1, lastQuery: query, lastMessageId: messageId };
          await new Promise((r) => setTimeout(r, 800));
          window.clearTimeout(timeout);
          setIsLoading(false);
          return askAI(query, messageId, true);
        }
        throw new Error(`Chat request failed (${response.status})`);
      }

      const contentType = response.headers.get("content-type") || "";
      let answer = "";
      if (contentType.includes("application/json")) {
        const payload = await response.json();
        answer = payload.answer || payload.reply || payload.message || "";
      } else {
        answer = await response.text();
      }
      if (!answer.trim()) throw new Error("The chat service returned an empty reply");

      retryStateRef.current = { count: 0, lastQuery: null, lastMessageId: null };
      setMessages((previous) => previous.map((message) =>
        message.id === messageId ? { ...message, kind: "answer", text: answer.trim() } : message,
      ));
    } catch (error) {
      const isTransient = error.name === "AbortError" || error.message.includes("500") || error.message.includes("502") || error.message.includes("503") || error.message.includes("504") || error.message.includes("429") || error.message.includes("Failed to fetch") || error.message.includes("NetworkError");
      if (isTransient && !isRetry && retryStateRef.current.count === 0) {
        retryStateRef.current = { count: 1, lastQuery: query, lastMessageId: messageId };
        await new Promise((r) => setTimeout(r, 800));
        window.clearTimeout(timeout);
        setIsLoading(false);
        return askAI(query, messageId, true);
      }
      setMessages((previous) => previous.map((message) =>
        message.id === messageId ? { ...message, kind: "error", query } : message,
      ));
    } finally {
      window.clearTimeout(timeout);
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = input.trim();
    if (!query || isLoading) return;
    setInput("");
    retryStateRef.current = { count: 0, lastQuery: query, lastMessageId: null };

    const userId = nextId.current;
    const messageId = userId + 1;
    push(
      { role: "user", text: query },
      { role: "bot", kind: "loading", query },
    );
    askAI(query, messageId);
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
        src={avatarSrc}
        alt=""
        onError={() => {
          if (avatarSrc !== LOGO_SRC) setAvatarSrc(LOGO_SRC);
          else setLogoFailed(true);
        }}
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

    let text = tr(UI.welcome);
    let links = [];

    if (message.kind === "answer") {
      text = message.text;
    } else if (message.kind === "loading") {
      text = tr(UI.typing);
    } else if (message.kind === "error") {
      text = tr(UI.networkError);
    } else if (message.kind === "welcome") {
      text = tr(UI.welcome);
    }

    return (
      <div key={message.id} className="tzc-row tzc-row--bot">
        <span className="tzc-avatar tzc-avatar--bot">
          {renderLogo("tzc-avatar-img")}
        </span>
        <div className="tzc-bot-col">
          <div className="tzc-bubble tzc-bubble--bot">{text}</div>

          {links.length > 0 && (
            <div className="tzc-links">{links.map(renderLink)}</div>
          )}

          {isLast && message.kind === "error" && (
            <button
              type="button"
              className="tzc-retry"
              onClick={() => {
                retryStateRef.current = { count: 0, lastQuery: message.query, lastMessageId: message.id };
                askAI(message.query, message.id);
              }}
              disabled={isLoading}
            >
              <RotateCcw size={14} aria-hidden="true" />
              {tr(UI.retry)}
            </button>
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
            disabled={isLoading}
            onChange={(event) => setInput(event.target.value)}
            placeholder={tr(UI.placeholder)}
            aria-label={tr(UI.placeholder)}
            maxLength={500}
            autoComplete="off"
          />
          <button
            type="submit"
            className="tzc-send"
            aria-label={tr(UI.send)}
            disabled={!input.trim() || isLoading}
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