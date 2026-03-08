import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const cards = [
  { title: 'Website Scanner', desc: 'Scan any URL for headers, tech stack & metadata', link: '/scanner' },
  { title: 'Sandbox IDE', desc: 'Write HTML/CSS/JS with live preview', link: '/sandbox' },
  { title: 'GitHub Analyzer', desc: 'Analyze repo languages, dependencies & stats', link: '/github' },
];

const Dashboard = () => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-dev-accent to-purple-500 bg-clip-text text-transparent">
          Welcome to DevScope
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          The ultimate progressive web app lab for developers. Analyze, inspect, and sandbox your code effortlessly.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <Link to={card.link} key={idx}>
            <motion.div
              whileHover={{ scale: 1.02, translateY: -5 }}
              className="bg-dev-surface p-6 rounded-xl border border-dev-border hover:border-dev-accent transition-all cursor-pointer shadow-lg hover:shadow-dev-accent/20 group"
            >
              <h2 className="text-xl font-bold text-white mb-2 group-hover:text-dev-accent transition-colors">
                {card.title}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
