import { useEffect, useRef, useState } from 'react';
import { askGemini } from './gemini.js';

const time = () =>
  new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase();

const INTRO = [
  'Hi! This is the DoSelect Chatbot. To get your query resolved, please select one of the following options:',
  'Note: Please make sure your browser setting is set to allow all cookies (including third-party cookies)',
];
const CHIPS = ['I am going to attempt the test', 'I have already started the test', 'I have completed the test'];

const menuMessages = () => INTRO.map((text) => ({ role: 'bot', text, t: time(), menu: true }));

/* tiny renderer: **bold** and `code` only */
function renderText(text) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

const RobotIcon = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 4v4" />
    <circle cx="20" cy="3.5" r="1.4" fill="#fff" />
    <rect x="9" y="8" width="22" height="16" rx="6" fill="#fff" stroke="none" />
    <circle cx="16" cy="15" r="2.2" fill="#5057b8" stroke="none" />
    <circle cx="24" cy="15" r="2.2" fill="#5057b8" stroke="none" />
    <path d="M16.5 19.5c2 1.4 5 1.4 7 0" stroke="#5057b8" strokeWidth="1.6" />
    <path d="M5 14v5M35 14v5" strokeWidth="3" />
    <path d="M10 26v7l6-4h13a4 4 0 0 0 4-4v-1" />
  </svg>
);
const HistoryIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#777" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 8v4l3 2" />
  </svg>
);
const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M21 3 3 10.5l7 3 3 7L21 3z" />
    <path d="M10 13.5 21 3" />
  </svg>
);

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(menuMessages);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, busy, open]);

  const send = async (raw) => {
    const text = raw.trim();
    if (!text || busy) return;
    const userMsg = { role: 'user', text, t: time() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      // only real conversation goes to Gemini (skip the static menu text)
      const history = next.filter((m) => !m.menu && !m.error).map(({ role, text: tx }) => ({ role, text: tx }));
      const reply = await askGemini(history);
      setMessages((m) => [...m, { role: 'bot', text: reply, t: time() }]);
    } catch (err) {
      setMessages((m) => [...m, { role: 'bot', text: err.message, t: time(), error: true }]);
    } finally {
      setBusy(false);
    }
  };

  const mainMenu = () => {
    if (busy) return;
    setMessages((m) => [...m, { role: 'user', text: 'Main Menu', t: time(), menu: true }, ...menuMessages()]);
  };

  return (
    <>
      {!open && (
        <button type="button" className="chatfab" aria-label="Open chat" onClick={() => setOpen(true)}>
          <RobotIcon />
        </button>
      )}

      {open && (
        <>
          <div className="chat__overlay" onClick={() => setOpen(false)} />
          <section className="chat" role="dialog" aria-label="DoSelect Chatbot">
            <div className="chat__top">
              <button type="button" className="chat__menu" onClick={mainMenu}>
                <HistoryIcon />
                <span>Main Menu</span>
              </button>
              <button type="button" className="chat__close" aria-label="Close chat" onClick={() => setOpen(false)}>
                ×
              </button>
            </div>

            <div className="chat__msgs">
              {messages.map((m, i) => (
                <div key={i} className={`msg msg--${m.role}${m.error ? ' msg--error' : ''}`}>
                  <span className="msg__text">{renderText(m.text)}</span>
                  <span className="msg__time">{m.t}</span>
                </div>
              ))}
              {busy && (
                <div className="msg msg--bot">
                  <span className="msg__text">Typing…</span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="chat__chips">
              {CHIPS.map((c) => (
                <button key={c} type="button" className="chip" onClick={() => send(c)} disabled={busy}>
                  {c}
                </button>
              ))}
            </div>

            <div className="chat__input">
              <input
                type="text"
                value={input}
                placeholder="Type message here..."
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
              />
              <button type="button" className="chat__send" aria-label="Send" onClick={() => send(input)} disabled={busy || !input.trim()}>
                <SendIcon />
              </button>
            </div>
          </section>
        </>
      )}
    </>
  );
}
