"use client";

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import styles from "./FingolChat.module.css";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const welcomeMessage: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I’m Fingol, RaVone’s AI project guide. What would you like help creating or improving?",
};

const suggestedPrompts = [
  "I need a website",
  "I have an app idea",
  "I want practical AI training",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getStringField(value: unknown, field: "reply" | "error") {
  if (!isRecord(value) || typeof value[field] !== "string") {
    return null;
  }

  return value[field].trim() || null;
}

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function FingolChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (window.matchMedia("(min-width: 481px)").matches) {
      inputRef.current?.focus();
    } else {
      closeButtonRef.current?.focus({ preventScroll: true });
    }
    const conversation = conversationRef.current;
    if (conversation) {
      conversation.scrollTop = conversation.scrollHeight;
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus({ preventScroll: true });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (isOpen && conversation) {
      conversation.scrollTop = conversation.scrollHeight;
    }
  }, [isOpen, messages, isSending]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || isSending) {
      return;
    }

    const userMessage: Message = {
      id: createMessageId(),
      role: "user",
      content,
    };
    const conversation = [...messages, userMessage]
      .slice(-12)
      .map(({ role, content: messageContent }) => ({
        role,
        content: messageContent,
      }));

    setIsSending(true);
    setError(null);

    try {
      const response = await fetch("/api/fingol", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error("Fingol returned an unreadable reply. Please try again.");
      }

      if (!response.ok) {
        throw new Error(
          getStringField(payload, "error") ??
            "Fingol couldn’t reply just now. Please try again.",
        );
      }

      const reply = getStringField(payload, "reply");
      if (!reply) {
        throw new Error("Fingol returned an empty reply. Please try again.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        userMessage,
        { id: createMessageId(), role: "assistant", content: reply },
      ]);
      setDraft("");
    } catch (sendError) {
      setDraft(content);
      setError(
        sendError instanceof Error
          ? sendError.message
          : "Fingol couldn’t reply just now. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  }

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close Fingol chat"
          className={styles.backdrop}
          onClick={() => {
            setIsOpen(false);
            launcherRef.current?.focus({ preventScroll: true });
          }}
          type="button"
        />
      )}
      <div className={styles.widget}>
      <section
        aria-labelledby="fingol-title"
        aria-modal="true"
        className={styles.panel}
        hidden={!isOpen}
        id="fingol-chat-panel"
        role="dialog"
      >
        <header className={styles.panelHeader}>
          <span aria-hidden="true" className={styles.brandMark}>
            F
          </span>
          <div className={styles.panelTitle}>
            <h2 id="fingol-title">Chat with Fingol</h2>
            <p>RaVone’s AI project guide</p>
          </div>
          <button
            aria-label="Close Fingol chat"
            className={styles.closeButton}
            onClick={() => {
              setIsOpen(false);
              launcherRef.current?.focus({ preventScroll: true });
            }}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div
          aria-label="Conversation with Fingol"
          className={styles.conversation}
          ref={conversationRef}
          role="log"
        >
          {messages.map((message) => (
            <div
              className={`${styles.message} ${
                message.role === "user" ? styles.userMessage : styles.assistantMessage
              }`}
              key={message.id}
            >
              {message.role === "assistant" && (
                <span className={styles.messageName}>Fingol</span>
              )}
              <p>{message.content}</p>
            </div>
          ))}
          {messages.length === 1 && !isSending && (
            <div aria-label="Suggested questions" className={styles.suggestions}>
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => void sendMessage(prompt)}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
          {isSending && (
            <p aria-live="polite" className={styles.typing}>
              Fingol is thinking…
            </p>
          )}
        </div>

        <div className={styles.composerArea}>
          {error && (
            <p className={styles.error} role="alert">
              {error}{" "}
              <a href="mailto:jamesonuoha17@gmail.com?subject=RaVone%20project%20enquiry">
                Email RaVone instead.
              </a>
            </p>
          )}
          <form className={styles.composer} onSubmit={handleSubmit}>
            <label className={styles.visuallyHidden} htmlFor="fingol-message">
              Your message to Fingol
            </label>
            <textarea
              id="fingol-message"
              maxLength={1500}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Tell Fingol what you have in mind…"
              ref={inputRef}
              rows={2}
              value={draft}
            />
            <button
              aria-label="Send message"
              className={styles.sendButton}
              disabled={!draft.trim() || isSending}
              type="submit"
            >
              <span aria-hidden="true">↑</span>
            </button>
          </form>
          <p className={styles.privacyNote}>
            Messages are sent to Google Gemini to generate replies. Please don’t share
            passwords or sensitive information.
          </p>
        </div>
      </section>

      <button
        aria-controls="fingol-chat-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fingol chat is open" : "Open chat with Fingol"}
        className={styles.launcher}
        onClick={() => setIsOpen((open) => !open)}
        ref={launcherRef}
        type="button"
      >
        <span aria-hidden="true" className={styles.launcherMark}>
          F
        </span>
        <span>Chat with Fingol</span>
        <span aria-hidden="true" className={styles.launcherSpark}>
          ✦
        </span>
      </button>
      </div>
    </>
  );
}
