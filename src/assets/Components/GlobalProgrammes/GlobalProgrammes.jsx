import { useState, useEffect } from 'react';
import './GlobalProgrammes.css';
import GDOP_Dec from '../../images/GDOP_Dec.jpeg';
import CommunionService_Dec from '../../images/CommunionService_Dec.jpeg';
import { client } from '../../../sanity/client';
import { urlFor } from '../../../sanity/image';
import { GLOBAL_PROGRAMS_QUERY } from '../../../sanity/queries';

const LOCAL_PROGRAMS = [
  {
    id: 1,
    image: GDOP_Dec,
    title: 'Global Day Of Prayer with Pastor Chris',
    badge: 'LIVE BROADCAST',
    isSpecialModal: false
  },
  {
    id: 2,
    image: CommunionService_Dec,
    title: 'Global Communion Service with Pastor Chris',
    badge: 'LIVE BROADCAST',
    isSpecialModal: true
  },
];

const GlobalPrograms = ({ onOpenHealingStreams }) => {
  const [programs, setPrograms] = useState(LOCAL_PROGRAMS);

  useEffect(() => {
    client
      .fetch(GLOBAL_PROGRAMS_QUERY)
      .then((data) => {
        if (data && data.length > 0) {
          const mapped = data.map((item, idx) => ({
            id: item._id || idx + 1,
            title: item.title,
            badge: item.badge || 'LIVE BROADCAST',
            image: LOCAL_PROGRAMS[idx]?.image || (item.image ? urlFor(item.image).url() : undefined),
            linkUrl: item.linkUrl,
            isSpecialModal: idx === 1 || item.title?.toLowerCase().includes('communion') || item.title?.toLowerCase().includes('healing'),
          }));
          setPrograms(mapped);
        }
      })
      .catch((err) => {
        console.error('Sanity global programs fetch error:', err);
      });
  }, []);

  return (
    <section className="global-programs-section">
      <div className="global-programs-container">
        <div className="global-programs-header">
          <span className="global-programs-label">LIVE BROADCASTS</span>
          <h2 className="global-programs-title">UPCOMING GLOBAL PROGRAMMES</h2>
          <p className="global-programs-desc">
            Experience inspiring moments from around the world, featuring impactful messages, uplifting music, and special live events. Stay connected, stay inspired, and be part of what’s happening across our global network.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className={`global-programs-grid ${programs.length === 1 ? 'single-program' : ''}`}>
          {programs.map((prog) => (
            <div
              key={prog.id}
              className={`global-program-card ${prog.isSpecialModal ? 'clickable-program-card' : ''}`}
              onClick={() => {
                if (prog.isSpecialModal && onOpenHealingStreams) {
                  onOpenHealingStreams();
                }
              }}
              role={prog.isSpecialModal ? 'button' : undefined}
              tabIndex={prog.isSpecialModal ? 0 : undefined}
              onKeyDown={(e) => {
                if (prog.isSpecialModal && (e.key === 'Enter' || e.key === ' ') && onOpenHealingStreams) {
                  e.preventDefault();
                  onOpenHealingStreams();
                }
              }}
            >
              <div className="global-program-img-wrapper">
                <img src={prog.image} alt={prog.title} className="global-program-img" />
                {/*
                {prog.isSpecialModal && (
                  <div className="global-program-card-overlay">
                    <span className="global-program-overlay-btn">
                      <span>View Full Details</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                  </div>
                )}
                */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    
  );
};

export default GlobalPrograms;
