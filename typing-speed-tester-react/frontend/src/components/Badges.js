import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Badges({ newBadges }) {
  return (
    <motion.div className="badges" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
      <h2>🏆 Badges Earned</h2>
      <div className="badges-list">
        <AnimatePresence>
          {newBadges.length > 0 ? (
            newBadges.map((badge, index) => (
              <motion.div
                key={index}
                className="badge-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.2 }}
              >
                <strong>{badge.name}</strong>
                <p>{badge.desc}</p>
              </motion.div>
            ))
          ) : (
            <p className="no-badges">Complete a test to earn badges!</p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default Badges;