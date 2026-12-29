import { Block, Phone } from '../bits.jsx';
import { useParallax } from '../hooks.js';

const STEPS = [
  ['h', 'Drag', 'Pick a soft block and drop it on the wooden tray.'],
  ['o', 'Match', 'Two H and one O touch, any way you like. Splash, that is water.'],
  ['c', 'Discover', 'Every new molecule puts on a show and fills a page in your book.'],
];

const FEATURES = [
  ['water', '11 real molecules', 'From water and oxygen gas to table salt, each with a short, true fact.'],
  ['flower', '15 missions', 'Fill the pond, feed the plant. They show what molecules are for. No timer.'],
  ['flame', 'Powers', 'Lava, cold, radiation and stars change the blocks around them.'],
  ['star', '20 costumes', 'Ninja, pirate, chef, shark and more. Earn them by playing.'],
];

const LAB = [
  ['helium', 'Helium', 'Lighter than air'],
  ['potassium', 'Potassium', 'Helps muscles move'],
  ['neon', 'Neon', 'Lights up signs'],
];

export default function Home() {
  const world = useParallax();
  return (
    <div ref={world}>
      <section className="hero">
        <div className="sky" data-speed="-0.12" aria-hidden="true">
          <Block atom="o" size={84} className="f1" />
          <Block atom="n" size={60} className="f2" />
          <Block atom="c" size={72} className="f3" />
          <Block atom="he" size={56} className="f4" />
          <Block atom="mg" size={66} className="f5" />
        </div>
        <div className="hero-copy">
          <p className="pill">A science block puzzle for kids</p>
          <h1>Drop blocks.<br />Make <em>real molecules.</em></h1>
          <p className="lead">Friendly atoms with faces join when they touch. No ads, no timer, nothing to buy.</p>
          <p className="actions">
            <a className="btn gold" href="#how">See how it plays</a>
            <span className="btn soon">Coming soon to Google Play</span>
          </p>
        </div>
        <div className="hero-art">
          <Phone src="play" alt="The wooden tray with atom blocks and three shapes to place" className="tilt" eager />
          <span className="near" data-speed="0.18" aria-hidden="true"><Block atom="h" size={128} /></span>
        </div>
      </section>

      <section id="how" className="steps" aria-labelledby="how-title">
        <h2 id="how-title">Easy to start</h2>
        <ol>
          {STEPS.map(([atom, title, text]) => (
            <li key={title} className="card" data-rise>
              <Block atom={atom} size={88} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="split">
        <div data-rise>
          <h2>Every find is a little show</h2>
          <p>Water splashes. Methane burns blue. Helium makes things float. A tap hurries it along, and nobody has to wait.</p>
          <p>Stuck? Tap the light bulb. A round ends only when nothing fits.</p>
        </div>
        <div className="float-wrap"><div data-speed="-0.08"><Phone src="molecule" alt="A methane molecule bursting out of the tray" /></div></div>
      </section>

      <section className="features" aria-labelledby="features-title">
        <h2 id="features-title">What is inside</h2>
        <ul>
          {FEATURES.map(([icon, title, text]) => (
            <li key={title} className="card" data-rise>
              <img src={`./img/${icon}.webp`} alt="" width="72" height="72" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <div className="pair">
          <Phone src="missions" alt="The missions page" />
          <Phone src="book" alt="The discovery book" />
        </div>
      </section>

      <section className="lab" aria-labelledby="lab-title">
        <div className="bubbles" data-speed="-0.2" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <h2 id="lab-title">The lab: meet 20 elements</h2>
        <p>Put an element into a plain block and watch what it does.</p>
        <ul>
          {LAB.map(([img, name, fact]) => (
            <li key={img} data-rise>
              <Phone src={img} alt={`${name} in the lab: ${fact}`} />
              <h3>{name}</h3>
              <p>{fact}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="parents" aria-labelledby="parents-title">
        <h2 id="parents-title">For parents</h2>
        <ul>
          <li data-rise><strong>No ads</strong>There is no advertising code in the game.</li>
          <li data-rise><strong>No account</strong>Nothing to sign up for.</li>
          <li data-rise><strong>No internet</strong>It plays offline and sends nothing.</li>
          <li data-rise><strong>Nothing to buy</strong>Stardust comes only from playing.</li>
        </ul>
        <p className="actions">
          <a className="btn" href="./privacy.html">Read the privacy policy</a>
          <a className="btn gold" href="./feedback.html">Send feedback</a>
        </p>
      </section>
    </div>
  );
}
