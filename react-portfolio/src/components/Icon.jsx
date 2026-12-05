import { BR, GL } from '../icons.js';

export default function Icon({ name }) {
  if (BR[name]) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill={BR[name].h} d={BR[name].p} /></svg>;
  }
  if (GL[name]) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#1d1114" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true" dangerouslySetInnerHTML={{ __html: GL[name] }} />
    );
  }
  return null;
}
