
import React, { useState } from 'react';
import Layout from './components/Layout';
import { View } from './types';
import Chat from './components/Chat';
import Memory from './components/Memory';
import Sentences from './components/Sentences';
import Riddles from './components/Riddles';
import WordSearch from './components/WordSearch';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.CHAT);

  const renderContent = () => {
    switch (currentView) {
      case View.CHAT:
        return <Chat />;
      case View.MEMORY:
        return <Memory />;
      case View.SENTENCES:
        return <Sentences />;
      case View.RIDDLES:
        return <Riddles />;
      case View.SEARCH:
        return <WordSearch />;
      default:
        return <Chat />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
