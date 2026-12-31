"use client";
import { useEffect, useRef, useState } from "react";

const HELLO = "Hi, I'm Shabbir's assistant. Tell me what you want to build and I'll help.";
const KEY = "shabbir-chat";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ role: "assistant", text: HELLO }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [mounted, setMounted] = useState(false);
  const box = useRef(null);
  const input = useRef(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    try { const s = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (Array.isArray(s) && s.length) setMsgs(s); } catch {}
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch {}
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs, busy, open]);
  useEffect(() => { if (open && input.current) input.current.focus(); }, [open]);

  async function send(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user", text: t }];
    setMsgs(next); setText(""); setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
      const j = await r.json().catch(() => ({}));
      setMsgs([...next, { role: "assistant", text: j.reply || "Please try again, or email shabbir12012003@gmail.com." }]);
    } catch {
      setMsgs([...next, { role: "assistant", text: "No connection. Please try again, or email shabbir12012003@gmail.com." }]);
    }
    setBusy(false);
  }

  if (!mounted) return null; // client only, so the page script can run first without a hydration clash
  return (
    <>
      {!open && (
        <button className="chat-btn" onClick={() => setOpen(true)} aria-label="Open chat assistant">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M8.5 9.5h7M8.5 12.5h4" /></svg>
          <span>Ask assistant</span>
        </button>
      )}
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Chat with Shabbir's assistant">
          <div className="chat-head">
            <div><b>Shabbir's assistant</b><small>Ask about services or start a project</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className="chat-log" ref={box} aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={"cm " + (m.role === "user" ? "me" : "bot")}>{m.text}</p>)}
            {busy && <p className="cm bot typing" aria-label="Typing"><i /><i /><i /></p>}
          </div>
          <form onSubmit={send}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={700} placeholder="Type your message" aria-label="Message" />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send message">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
