// A soft clay block with a face, like the ones in the game.
export function Block({ atom, size = 96, className = '', ...rest }) {
  return (
    <span className={`block block-${atom} ${className}`} style={{ '--size': `${size}px` }} aria-hidden="true" {...rest}>
      <img src={`./img/face_${atom}.webp`} alt="" />
    </span>
  );
}

// Heights of the 600 wide screenshots, so their room is held before they load.
const TALL = { play: 633, molecule: 633, missions: 972, book: 926, helium: 1067, potassium: 1067, neon: 1067 };

export function Phone({ src, alt, className = '', eager = false }) {
  return (
    <figure className={`phone ${className}`}>
      <img src={`./img/${src}.webp`} alt={alt} width="600" height={TALL[src]} loading={eager ? 'eager' : 'lazy'} />
    </figure>
  );
}

export function PageHead({ title, note, atom }) {
  return (
    <header className="page-head">
      <Block atom={atom} size={92} />
      <h1>{title}</h1>
      {note && <p>{note}</p>}
    </header>
  );
}
