import { useEffect, useRef, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { COMPANY, OFFICES } from '../data/company';
import { SERVICES } from '../data/services';
import '../styles/chatbot.css';

const contact = `Email ${COMPANY.email} or call ${COMPANY.phoneDisplay}.`;

// Used when the AI service is not available
function quickAnswer(text) {
  const t = text.toLowerCase();
  if (/service|offer|what.*do/.test(t)) return `We offer: ${SERVICES.map((s) => s.name).join(', ')}.`;
  if (/office|where|location|address/.test(t)) return `Our offices are in ${OFFICES.map((o) => o.city).join(', ')}.`;
  if (/job|career|intern|hiring/.test(t)) return 'Please see the Careers page for details.';
  return `For this, please speak to our team. ${contact}`;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! Ask me about our services, offices or careers.' }
  ]);
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, open]);

  const send = async (value) => {
    const content = value.trim();
    if (!content || busy) return;
    const history = [...messages, { role: 'user', content }];
    setMessages(history);
    setText('');
    setBusy(true);
    let reply;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history })
      });
      if (!r.ok) throw new Error();
      reply = (await r.json()).reply;
    } catch {
      reply = quickAnswer(content);
    }
    setMessages([...history, { role: 'assistant', content: reply || contact }]);
    setBusy(false);
  };

  return (
    <div className="chat" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <section className="chat__panel" aria-label="Meta Caps assistant">
          <header className="chat__head">Meta Caps Assistant</header>
          <div className="chat__log" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={`chat__msg chat__msg--${m.role}`}>{m.content}</p>
            ))}
            {busy && <p className="chat__msg">Typing…</p>}
            <div ref={end} />
          </div>
          <div className="chat__chips">
            {['Services', 'Office locations', 'Careers'].map((q) => (
              <button key={q} type="button" onClick={() => send(q)}>{q}</button>
            ))}
          </div>
          <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500}
              placeholder="Type your question" aria-label="Your question" autoFocus />
            <button type="submit" aria-label="Send" disabled={busy}><Send size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" className="chat__toggle" aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Ask Meta Caps'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <><Bot /><span>Ask Meta Caps</span></>}
      </button>
    </div>
  );
}
