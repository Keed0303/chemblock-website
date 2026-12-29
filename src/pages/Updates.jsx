import { PageHead } from '../bits.jsx';

// Taken from the project's history. Newest first.
const LOG = [
  {
    when: '29 December 2026', title: 'Easier, friendlier, dressed up', tag: 'In testing, not released',
    items: [
      'Atoms join when they touch, in any order.',
      'Rounds start with small pieces, and the first screen is much simpler.',
      'New look for the screens: wood, paper and clay.',
      '20 costumes for the elements.',
      'The lab with the first 20 elements of the periodic table.',
      'Bug fixes for saving, hints, stardust and settings, and a "For parents" page.',
    ],
  },
  {
    when: '28 December 2026', title: 'Ready for more phones',
    items: ['Layout fits more screen shapes.', 'A smaller download for 64-bit phones.', 'You no longer wait for a molecule show to end.'],
  },
  {
    when: '27 December 2026', title: 'The first version',
    items: [
      'The puzzle: drop shapes on the tray and make molecules.',
      'Angled wooden tray, and lava, cold and radiation blocks.',
      'Star shop, hints, rarity, new elements and missions.',
      'A tutorial you play, with a hand that shows every move.',
      'Atoms hold hands before they join.',
    ],
  },
];

export default function Updates() {
  return (
    <>
      <PageHead atom="n" title="Update history" note="What changed, newest first." />
      <ol className="timeline">
        {LOG.map((one) => (
          <li key={one.when} className="card" data-rise>
            <p className="pill">{one.when}</p>
            {one.tag && <p className="pill warn">{one.tag}</p>}
            <h2>{one.title}</h2>
            <ul>{one.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ol>
    </>
  );
}
