import { useState } from 'react';
import { PageHead } from '../bits.jsx';
import { SITE, email } from '../site.js';

const KINDS = ['Something fun', 'Too hard or confusing', 'Something broke', 'An idea', 'Privacy or my data'];

export default function Feedback() {
  const [kind, setKind] = useState(KINDS[0]);
  const [text, setText] = useState('');
  const [phone, setPhone] = useState('');
  const message = `${text}\n\nPhone: ${phone || 'not given'}\nGame version: ${SITE.version}`;

  const send = (event) => {
    event.preventDefault();
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Chemblock: ${kind}`)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <PageHead atom="na" title="Feedback" note="Tell us what was fun, hard or broken. Grown-ups, please send it for the kids." />
      <form className="card form" onSubmit={send}>
        <fieldset>
          <legend>What is it about?</legend>
          {KINDS.map((one) => (
            <label key={one} className="chip">
              <input type="radio" name="kind" checked={kind === one} onChange={() => setKind(one)} />
              <span>{one}</span>
            </label>
          ))}
        </fieldset>
        <label>Your message
          <textarea required rows="6" maxLength="1500" value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <label>Phone model (optional)
          <input value={phone} maxLength="60" onChange={(e) => setPhone(e.target.value)} />
        </label>
        <p className="small">This page sends nothing by itself. The button opens your own email app, and you decide whether to send. Please leave out a child’s name or photo.</p>
        <button className="btn gold" type="submit" disabled={!SITE.email}>Open my email</button>
        {!SITE.email && <p className="small">The contact email is not set yet ({email}).</p>}
      </form>
    </>
  );
}
