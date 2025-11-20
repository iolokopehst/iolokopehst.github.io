import React from 'react';
import { statistics } from '../../data/statistics';

const StatisticsSection = () => (
  <section className="py-20 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-6">
        {statistics.map((stat, index) => (
          <div key={index} className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 text-center hover:border-purple-500/50 transition-all duration-300">
            <div className="text-purple-400 flex justify-center mb-4">{stat.icon}</div>
            <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatisticsSection;
