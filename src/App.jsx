import { useEffect, useState } from 'react';
import logo from './assets/logo.png';
import Landing from './Landing.jsx';
import ChatBot from './ChatBot.jsx';
import { questions, TOTAL } from './questions.js';

const pad = (n) => String(n).padStart(2, '0');
const fmt = (s) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

/* ---------- icons ---------- */
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" strokeLinecap="round" />
  </svg>
);
const WifiIcon = () => (
  <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="#2fd36b" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 7.5a15 15 0 0 1 22 0" />
    <path d="M5.5 11.5a10 10 0 0 1 15 0" />
    <path d="M9 15a5 5 0 0 1 8 0" />
    <circle cx="13" cy="18" r="1.3" fill="#2fd36b" stroke="none" />
  </svg>
);
const MenuIcon = () => (
  <svg width="4" height="16" viewBox="0 0 4 16" fill="#fff">
    <circle cx="2" cy="2" r="1.7" />
    <circle cx="2" cy="8" r="1.7" />
    <circle cx="2" cy="14" r="1.7" />
  </svg>
);
const BookmarkIcon = () => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="#f5c400" strokeWidth="1.6">
    <path d="M3 2h12v17l-6-4.5L3 19z" strokeLinejoin="round" />
  </svg>
);
const McqIcon = () => (
  <svg width="13" height="11" viewBox="0 0 13 11" fill="#6b7280">
    <rect y="0" width="13" height="1.8" />
    <rect y="3" width="13" height="1.8" />
    <rect y="6" width="13" height="1.8" />
    <rect y="9" width="13" height="1.8" />
  </svg>
);
const PencilIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  </svg>
);
const EraserIcon = () => (
  <svg width="16" height="14" viewBox="0 0 24 20" fill="currentColor">
    <path d="M15.1 1.2a2 2 0 0 1 2.8 0l4.9 4.9a2 2 0 0 1 0 2.8L12.6 19H5.4L1.2 14.8a2 2 0 0 1 0-2.8L15.1 1.2zM6.6 17h4.2l3.1-3.1-5.7-5.7-5.3 5.3a0 0 0 0 0 0 0L6.6 17z" />
  </svg>
);
const UnsolvedIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#555" />
    <rect x="10.8" y="10" width="2.4" height="8" fill="#fff" />
    <circle cx="12" cy="6.6" r="1.5" fill="#fff" />
  </svg>
);
const InfoIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#5b5bd6" />
    <rect x="10.8" y="10" width="2.4" height="8" fill="#fff" />
    <circle cx="12" cy="6.6" r="1.5" fill="#fff" />
  </svg>
);

/* ---------- components ---------- */
function Header({ seconds, attempted }) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const expired = seconds === 0;
  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="doselect" />
      <span className="header__title">All problem types</span>

      <div className="header__timer" aria-label="Time remaining">
        <ClockIcon />
        {expired ? (
          <span className="timer__expired">Time expired</span>
        ) : (
          <span className="timer__text" title={fmt(seconds)}>
            {h > 0 && (<><b>{pad(h)}</b><i>H </i></>)}
            <b>{pad(m)}</b><i> M </i>
            <b>{pad(s)}</b><i> S</i>
          </span>
        )}
      </div>
      <span className="visually-hidden" aria-live="off">{fmt(seconds)}</span>

      <div className="header__progress">
        <div className="progress__bar">
          <div className="progress__fill" style={{ width: `${(attempted / TOTAL) * 100}%` }} />
          <span className="progress__dot" />
        </div>
        <span className="progress__label">{attempted}/{TOTAL} Questions attempted</span>
      </div>

      <div className="header__right">
        <WifiIcon />
        <span className="header__help">Help</span>
        <MenuIcon />
      </div>
    </header>
  );
}

function Sidebar({ current, answers, onSelect }) {
  return (
    <nav className="sidebar" aria-label="Questions">
      <button className="sidebar__all" type="button">All</button>
      {Array.from({ length: TOTAL }, (_, i) => {
        const n = i + 1;
        const cls = ['sidebar__item'];
        if (answers[n] !== undefined) cls.push('is-answered');
        if (current === n) cls.push('is-current');
        return (
          <button key={n} type="button" className={cls.join(' ')} onClick={() => onSelect(n)}>
            {n}
          </button>
        );
      })}
    </nav>
  );
}

function RadioCard({ label, checked, onChange, name, value }) {
  return (
    <label className={`option${checked ? ' is-checked' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="option__radio" />
      <span className="option__label">{label}</span>
    </label>
  );
}

function Question({ q, selected, onAnswer, onClear, onNext, isLast, expired }) {
  return (
    <main className="main">
      <div className="main__bookmark"><BookmarkIcon /></div>
      <h1 className="q__title">{q.id}. {q.title}</h1>
      <div className="q__type"><McqIcon /><span>MCQ</span></div>

      <h2 className="q__heading q__heading--desc">Description</h2>
      <p className="q__desc">{q.description}</p>

      <div className="answer-row">
        <div>
          <h3 className="q__heading q__heading--ans">Answer</h3>
          <p className="q__hint">Please choose a correct answer.</p>
          {selected !== undefined ? (
            <span className="attempted"><PencilIcon />ATTEMPTED</span>
          ) : (
            <span className="attempted attempted--unsolved"><UnsolvedIcon />UNSOLVED</span>
          )}
        </div>
        <button type="button" className="clear-btn" onClick={onClear} disabled={selected === undefined}>
          <EraserIcon />CLEAR
        </button>
      </div>

      <div className="options" role="radiogroup">
        {q.options.map((opt, i) => (
          <RadioCard
            key={i}
            name={`q-${q.id}`}
            value={i}
            label={opt}
            checked={selected === i}
            onChange={() => !expired && onAnswer(i)}
          />
        ))}
      </div>

      <p className="report">
        Having an issue with this question? <InfoIcon /> <a href="#report" onClick={(e) => e.preventDefault()}>Report</a>
      </p>
      <button type="button" className="continue-btn" onClick={onNext} disabled={isLast}>
        CONTINUE TO NEXT QUESTIONS
      </button>
      {expired && <p className="expired-msg">Time is up! The exam has ended and answers can no longer be changed.</p>}
    </main>
  );
}

export default function App() {
  const [current, setCurrent] = useState(9);
  const [answers, setAnswers] = useState({});
  const [seconds, setSeconds] = useState(null); // null = landing page (exam not started)
  const started = seconds !== null;

  // single shared countdown timer (starts after "GO" on landing page)
  useEffect(() => {
    if (!started) return undefined;
    const id = setInterval(() => {
      setSeconds((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [started]);

  if (!started) {
    return <Landing totalQuestions={TOTAL} onStart={(secs) => setSeconds(secs)} />;
  }

  const q = questions[current - 1];
  const attempted = Object.keys(answers).length;

  const answer = (idx) => setAnswers((a) => ({ ...a, [current]: idx }));
  const clear = () =>
    setAnswers((a) => {
      const { [current]: _removed, ...rest } = a;
      return rest;
    });
  const next = () => setCurrent((c) => Math.min(TOTAL, c + 1));

  return (
    <div className="app">
      <Header seconds={seconds} attempted={attempted} />
      <div className="body">
        <Sidebar current={current} answers={answers} onSelect={setCurrent} />
        <Question
          q={q}
          selected={answers[current]}
          onAnswer={answer}
          onClear={clear}
          onNext={next}
          isLast={current === TOTAL}
          expired={seconds === 0}
        />
      </div>
      <ChatBot />
    </div>
  );
}
