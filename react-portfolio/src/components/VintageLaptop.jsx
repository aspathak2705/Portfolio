import { CONTACT, LINKEDIN_DATA } from '../data.js';
import Icon from './Icon.jsx';
import Magnet from './Magnet.jsx';

export default function VintageLaptop() {
  return (
    <section className="vlaptop" aria-label="LinkedIn Profile Preview">
      <div className="vlaptop__lid">
        <div className="vlaptop__cam" aria-hidden="true" />
        <div className="vlaptop__screen">
          <div className="vlaptop__bar">
            <span className="vlaptop__in"><Icon name="LinkedIn" /></span>
            <span className="vlaptop__url">linkedin.com/in/atharva-pathak-38b63b22b</span>
            <span className="vlaptop__dots" aria-hidden="true"><i /><i /><i /></span>
          </div>

          <div className="vlaptop__body">
            <div className="vlaptop__profile">
              <img className="vlaptop__av" src="/assets/avatar.jpg" alt={LINKEDIN_DATA.name} />
              <div>
                <div className="vlaptop__name">
                  <h4>{LINKEDIN_DATA.name}</h4>
                  <span className="vlaptop__badge">{LINKEDIN_DATA.badge}</span>
                </div>
                <p className="vlaptop__head">{LINKEDIN_DATA.headline}</p>
                <small className="vlaptop__loc">{LINKEDIN_DATA.location} · {LINKEDIN_DATA.school}</small>
              </div>
            </div>

            <div className="vlaptop__posts">
              {LINKEDIN_DATA.highlights.map((h) => (
                <a key={h.tag} className="vlaptop__post" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  <em>{h.tag}</em>
                  <span>{h.title}</span>
                </a>
              ))}
            </div>

            <div className="vlaptop__foot">
              <Magnet padding={40} magnetStrength={3}>
                <a className="vlaptop__btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  Open Live LinkedIn ↗
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </div>

      <div className="vlaptop__base" aria-hidden="true">
        <div className="vlaptop__keys" />
        <div className="vlaptop__pad" />
      </div>
    </section>
  );
}
