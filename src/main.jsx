import React from 'react';
import ReactDOM from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import './styles.css';

const entries = [
  {
    id: 'trail-lines',
    title: 'Trail Lines',
    kind: 'Monsoon Hike',
    date: 'Jul 2025',
    size: 'tall',
    image:
      'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'cabin-fire',
    title: 'Cabin Circle',
    kind: 'Night Meetup',
    date: 'Sep 2025',
    size: 'wide',
    image:
      'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'ridge-drop',
    title: 'Ridge Drop',
    kind: 'Sunrise Trek',
    date: 'Nov 2025',
    size: 'regular',
    image:
      'https://images.unsplash.com/photo-1501554728187-ce583db33af7?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'field-echo',
    title: 'Field Echo',
    kind: 'Open Air Jam',
    date: 'Jan 2026',
    size: 'regular',
    image:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'summit-note',
    title: 'Summit Note',
    kind: 'Final Push',
    date: 'Mar 2026',
    size: 'tall',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'camp-weave',
    title: 'Camp Weave',
    kind: 'Event Setup',
    date: 'Apr 2026',
    size: 'wide',
    image:
      'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1400&q=80',
  },
];

function App() {
  return (
    <main className="page-shell">
      <motion.header
        className="hero"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow">Kath Community</p>
        <h1>Moments from trails and gatherings.</h1>
        <p className="lead">
          A quiet visual archive of hikes, event builds, and shared weekends.
        </p>
      </motion.header>

      <motion.section
        className="gallery-grid"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.08,
              delayChildren: 0.15,
            },
          },
        }}
      >
        <AnimatePresence>
          {entries.map((entry) => (
            <motion.article
              key={entry.id}
              className={`card ${entry.size}`}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              layout
            >
              <div className="image-wrap">
                <img src={entry.image} alt={entry.title} loading="lazy" />
              </div>
              <div className="meta">
                <p>{entry.kind}</p>
                <div>
                  <h2>{entry.title}</h2>
                  <span>{entry.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
