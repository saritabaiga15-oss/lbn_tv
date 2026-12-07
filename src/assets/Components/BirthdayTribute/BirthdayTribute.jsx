import { useState, useEffect } from 'react';
import './BirthdayTribute.css';
import PastorChrisBday from '../../images/PastorChris_Bday.jpeg';
import { client } from '../../../sanity/client';
import { urlFor } from '../../../sanity/image';
import { BIRTHDAY_TRIBUTES_QUERY } from '../../../sanity/queries';

const LOCAL_TRIBUTE = {
  id: 'local-birthday-tribute',
  title: 'Happy Birthday To The Prophet Of Our Generation',
  badge: '7 DECEMBER · SPECIAL CELEBRATION',
  image: PastorChrisBday,
  personName: 'Rev. Dr. Chris Oyakhilome',
  linkUrl: null,
};

const resolveTributeText = (value, fallback) => {
  const trimmed = value?.trim();
  return trimmed && trimmed.toLowerCase() !== 'birthday tribute' ? trimmed : fallback;
};

const BirthdayTribute = () => {
  const [tributes, setTributes] = useState([LOCAL_TRIBUTE]);

  useEffect(() => {
    client
      .fetch(BIRTHDAY_TRIBUTES_QUERY)
      .then((data) => {
        if (data && data.length > 0) {
          const mapped = data.map((item, idx) => ({
            id: item._id || idx + 1,
            title: resolveTributeText(item.title, LOCAL_TRIBUTE.title),
            badge: resolveTributeText(item.badge, LOCAL_TRIBUTE.badge),
            personName: item.personName || LOCAL_TRIBUTE.personName,
            linkUrl: item.linkUrl || null,
            image: item.image ? urlFor(item.image).url() : LOCAL_TRIBUTE.image,
          }));
          setTributes(mapped);
        }
      })
      .catch((err) => {
        console.error('Sanity birthday tribute fetch error:', err);
      });
  }, []);

  return (
    <section className="birthday-section" aria-label="Birthday Tribute">
      <div className="birthday-container">
        {tributes.map((tribute) => (
          <div key={tribute.id} className="birthday-item">
            <div className="birthday-header">
              <div className="birthday-eyebrow">
                <span className="birthday-eyebrow-line" aria-hidden="true" />
                <span className="birthday-label">{tribute.badge}</span>
                <span className="birthday-eyebrow-line" aria-hidden="true" />
              </div>
              <h2 className="birthday-title">{tribute.title}</h2>
            </div>

            <div className="birthday-showcase">
              <div className="birthday-glow" aria-hidden="true" />
              {tribute.linkUrl ? (
                <a
                  href={tribute.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="birthday-banner-card"
                >
                  <div className="birthday-banner-wrapper">
                    <img
                      src={tribute.image}
                      alt={`${tribute.title} - ${tribute.personName}`}
                      className="birthday-banner-img"
                    />
                  </div>
                </a>
              ) : (
                <div className="birthday-banner-card">
                  <div className="birthday-banner-wrapper">
                    <img
                      src={tribute.image}
                      alt={`${tribute.title} - ${tribute.personName}`}
                      className="birthday-banner-img"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BirthdayTribute;
