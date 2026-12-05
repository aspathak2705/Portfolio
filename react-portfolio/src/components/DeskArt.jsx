const Backdrop = ({ id, w, h, innerH, barY, inset, innerW, className }) => (
  <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M14 0H0V14" fill="none" stroke="#fff" strokeOpacity=".07" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width={w} height={h} fill="#27348b" />
    <rect x={inset} y={inset === 30 ? 36 : 20} width={innerW} height={innerH} fill="#2c3a98" />
    <rect x={inset} y={inset === 30 ? 36 : 20} width={innerW} height={innerH} fill={`url(#${id})`} />
    <rect x={inset} y={barY} width={innerW} height="9" fill="#1d1114" />
  </svg>
);

export default function DeskArt() {
  return (
    <>
      <Backdrop className="art dsk" id="gp" w={736} h={470} inset={30} innerW={676} innerH={400} barY={436} />
      <Backdrop className="art mob" id="gp2" w={390} h={880} inset={10} innerW={370} innerH={838} barY={850} />
      <img className="u dimg d-laptop" src="/assets/laptop.webp" alt="" />
      <img className="u dimg d-coffee" src="/assets/coffee.webp" alt="" />
      <img className="u dimg d-person" src="/assets/person.webp" alt="Atharva writing in a diary" />
    </>
  );
}
