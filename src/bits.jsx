// A soft clay block with a face, like the ones in the game.
export function Block({ atom, size = 96, className = '', ...rest }) {
  return (
    <span className={`block block-${atom} ${className}`} style={{ '--size': `${size}px` }} aria-hidden="true" {...rest}>
      <img src={`./img/face_${atom}.webp`} alt="" />
    </span>
  );
}

export function Phone({ src, alt, className = '' }) {
  return (
    <figure className={`phone ${className}`}>
      <img src={`./img/${src}.webp`} alt={alt} loading="lazy" />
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
