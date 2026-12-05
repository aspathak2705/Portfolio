const Backdrop = ({ id, w, h, innerH, barY, inset, innerW, className }) => (
  <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M14 0H0V14" fill="none" stroke="#fff" strokeOpacity=".07" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x={inset} y={inset === 30 ? 36 : 20} width={innerW} height={innerH} fill="#2c3a98" fillOpacity="0.62" />
    <rect x={inset} y={inset === 30 ? 36 : 20} width={innerW} height={innerH} fill={`url(#${id})`} />
    <rect x={inset} y={barY} width={innerW} height="9" fill="#1d1114" />
  </svg>
);

export default function DeskArt() {
  return (
    <>
      <Backdrop className="art dsk" id="gp" w={736} h={470} inset={30} innerW={676} innerH={400} barY={436} />
      <Backdrop className="art mob" id="gp2" w={390} h={760} inset={10} innerW={370} innerH={718} barY={730} />
      <img className="u dimg d-scene" src="/assets/desk-scene.png?v=4" alt="Atharva writing in a diary at his desk" />
    </>
  );
}
