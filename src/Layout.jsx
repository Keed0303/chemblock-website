import { SITE, email, developer } from './site.js';
import { useRise } from './hooks.js';

const LINKS = [
  ['home', './index.html', 'Home'],
  ['updates', './updates.html', 'Updates'],
  ['feedback', './feedback.html', 'Feedback'],
  ['privacy', './privacy.html', 'Privacy'],
];

export default function Layout({ page, children }) {
  useRise();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="bar" aria-label="Main">
        <a className="brand" href="./index.html">Chem<span>block</span></a>
        <ul>
          {LINKS.map(([key, href, label]) => (
            <li key={key}>
              <a href={href} aria-current={page === key ? 'page' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <main id="main">{children}</main>
      <footer>
        <p className="brand">Chem<span>block</span></p>
        <ul>
          <li><a href="./privacy.html">Privacy policy</a></li>
          <li><a href="./delete-data.html">Delete your data</a></li>
          <li><a href="./feedback.html">Contact and feedback</a></li>
          <li><a href="./updates.html">Update history</a></li>
        </ul>
        <p>Made by {developer} · {email}</p>
        <p className="small">
          Version {SITE.version}, not yet on Google Play. Google Play is a trademark of Google LLC.
          The chemistry is made simple for children. Please do not try it with real chemicals.
        </p>
      </footer>
    </>
  );
}
