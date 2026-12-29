import { PageHead } from '../bits.jsx';
import { email } from '../site.js';

export default function DeleteData() {
  return (
    <>
      <PageHead atom="cl" title="Delete your data" note="There are no accounts, so your data is only on your device." />
      <article className="prose card">
        <h2>Delete everything</h2>
        <ol>
          <li>On Android, open <strong>Settings → Apps → Chemblock</strong>.</li>
          <li>Choose <strong>Storage → Clear data</strong>, or uninstall the game.</li>
        </ol>
        <p>This removes all of it, including costumes. It cannot be undone.</p>

        <h2>Start again, keep the costumes</h2>
        <ol>
          <li>Open Settings in the game.</li>
          <li>Choose <strong>Erase all</strong> and confirm.</li>
        </ol>
        <p>This erases your book, stardust, blocks and best score. Your costumes stay. If you play both the classic game and “All elements”, do it in each.</p>

        <h2>Emails you sent us</h2>
        <p>Write to {email} from the same address and ask us to delete them, and we will.</p>
      </article>
    </>
  );
}
