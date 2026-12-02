import { useState } from 'react';
import logo from './assets/logo.png';

const PRESETS = [15, 30, 45, 60, 90, 120];

export default function Landing({ onStart, totalQuestions }) {
  const [minutes, setMinutes] = useState(90);
  const [custom, setCustom] = useState('');

  const customValue = parseInt(custom, 10);
  const useCustom = custom !== '';
  const finalMinutes = useCustom ? customValue : minutes;
  const valid = Number.isInteger(finalMinutes) && finalMinutes >= 1 && finalMinutes <= 600;

  return (
    <div className="landing">
      <header className="header">
        <img className="header__logo" src={logo} alt="doselect" />
        <span className="header__title">All problem types</span>
      </header>

      <div className="landing__body">
        <div className="landing__panel">
          <h1 className="landing__title">Choose exam duration</h1>
          <p className="landing__sub">
            {totalQuestions} questions. The timer starts as soon as you click Go.
          </p>

          <div className="landing__presets">
            {PRESETS.map((m) => (
              <button
                key={m}
                type="button"
                className={`preset${!useCustom && minutes === m ? ' is-active' : ''}`}
                onClick={() => {
                  setMinutes(m);
                  setCustom('');
                }}
              >
                {m} min
              </button>
            ))}
          </div>

          <label className="landing__custom">
            <span>Or enter custom minutes</span>
            <input
              type="number"
              min="1"
              max="600"
              value={custom}
              placeholder="e.g. 75"
              onChange={(e) => setCustom(e.target.value)}
            />
          </label>

          {!valid && <p className="landing__error">Enter a value between 1 and 600 minutes.</p>}

          <button type="button" className="continue-btn landing__go" disabled={!valid} onClick={() => onStart(finalMinutes * 60)}>
            GO
          </button>
        </div>
      </div>
    </div>
  );
}
