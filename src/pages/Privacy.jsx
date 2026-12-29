import { PageHead } from '../bits.jsx';
import { SITE, email, developer } from '../site.js';

export default function Privacy() {
  return (
    <>
      <PageHead atom="si" title="Privacy policy" note={`Last changed: ${SITE.privacyDate}`} />
      <article className="prose card">
        <p>Chemblock is a puzzle game for children, made by {developer}. This page covers the game and this website.</p>

        <h2>In short</h2>
        <p><strong>The game collects nothing.</strong> It does not collect, store on a server or share any personal information about you or your child. There is no account, advertising, analytics or tracking, and the game does not use the internet.</p>

        <h2>What data is taken, and how</h2>
        <table>
          <thead><tr><th>Where</th><th>What</th><th>How and why</th></tr></thead>
          <tbody>
            <tr><td>The game, on your device</td><td>Finds, stardust, costumes, missions, the running round and settings</td><td>Saved by the game on the device so you can go on later. It is never sent to us or anyone.</td></tr>
            <tr><td>This website</td><td>Nothing by us</td><td>No cookies, no analytics, no sign-up. The company that hosts the site may keep ordinary technical logs, such as an IP address.</td></tr>
            <tr><td>Email you choose to send</td><td>Your address and what you write</td><td>Used only to answer you and to fix the game. Grown-ups should send it, not children.</td></tr>
          </tbody>
        </table>

        <h2>Permissions</h2>
        <p>One: vibration, so the phone can answer when a block lands. You can turn it off in Settings.</p>

        <h2>Purchases</h2>
        <p>Nothing in the game costs real money. Stardust comes from playing.</p>

        <h2>Children</h2>
        <p>The game is made for children and treats everyone the same way, whatever their age. We do not ask children for any information.</p>

        <h2>How long data is kept, and how to delete it</h2>
        <p>Game data stays on your device until you erase it or remove the game. See <a href="./delete-data.html">how to delete your data</a>. We delete emails when they are no longer needed, or when you ask.</p>

        <h2>Google Play</h2>
        <p>When you install from Google Play, Google handles data under its own <a href="https://policies.google.com/privacy" rel="noreferrer">privacy policy</a>. We get no personal information from it through the game.</p>

        <h2>Changes and questions</h2>
        <p>If this policy changes, this page and its date change too. Write to {email}.</p>
      </article>
    </>
  );
}
