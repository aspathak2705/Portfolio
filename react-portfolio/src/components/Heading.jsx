import SplitText from './SplitText.jsx';

// parts: [{ t: 'Case' }, { t: 'files', em: true }]
export default function Heading({ parts }) {
  return (
    <h2 className="h-xl">
      {parts.map((p, i) => (
        <span key={i}>
          {i > 0 && !p.t.startsWith(',') && ' '}
          <SplitText tag="span" text={p.t} className={p.em ? 'em' : ''} effect="blur" splitType="chars"
            delay={45} duration={0.9} textAlign="left" rootMargin="0px" />
        </span>
      ))}
    </h2>
  );
}
