import { useState } from 'react';
import { CircleHelp } from 'lucide-react';

// Main component
const ProfileWidget = () => {
  const [activeTab, setActiveTab] = useState('about'); // 'about', 'experiences', 'recommended'

  return (
    <div className="bg-zinc-800 rounded-xl p-6 shadow-lg">
      {/* Header with icon and tabs */}
      <div className="flex justify-between items-center">
        <CircleHelp className="text-gray-400" size={20} />
        <TabSwitcher activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      <div className="mt-6">
        {activeTab === 'about' && <AboutContent />}
        {activeTab === 'experiences' && <ExperiencesContent />}
        {activeTab === 'recommended' && <RecommendedContent />}
      </div>
    </div>
  );
};

// Tab switching component
const TabSwitcher = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' },
  ];

  return (
    <div className="flex space-x-1 bg-zinc-900 p-1 rounded-full">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`
            py-2 px-9 rounded-full text-sm font-medium transition-colors duration-200
            ${activeTab === tab.id
              ? 'bg-white text-zinc-900'
              : 'text-gray-400 hover:text-white'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

// Content for "About Me" tab
const AboutContent = () => (
  <div className="text-gray-300 space-y-4">
    <p>
      Hello! I'm Dave, your sales rep here from Salesforce. I've been
      working at this awesome company for 5 years now.
    </p>
    <p>
      I was born and raised in Albany, NY & have been living in Santa
      Carla for the past 10 years my wife Tiffany and my 4 year old twin
      daughters - Emma and Ella. Both of them are just starting school,
      so my calendar is usually blocked between 9–10 AM.
    </p>
  </div>
);

// Placeholder content for other tabs
const ExperiencesContent = () => (
  <div className="text-gray-400">
    <p>Experiences content will be displayed here.</p>
  </div>
);

const RecommendedContent = () => (
  <div className="text-gray-400">
    <p>Recommended content will be displayed here.</p>
  </div>
);

export default ProfileWidget;