import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthForm from './components/AuthForm';
import Navigation from './components/Navigation';
import ChatInterface from './components/ChatInterface';
import SavedNotes from './components/SavedNotes';
import Settings from './components/Settings';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState('chat');
  const [savedNotes, setSavedNotes] = useState([]);

  const handleSaveNote = (content, title) => {
    if (!user) return;

    // Determine subject based on content
    let subject = 'General';
    if (content.toLowerCase().includes('history') || content.toLowerCase().includes('revolution')) {
      subject = 'History';
    } else if (content.toLowerCase().includes('science') || content.toLowerCase().includes('biology') || content.toLowerCase().includes('chemistry')) {
      subject = 'Science';
    } else if (content.toLowerCase().includes('math') || content.toLowerCase().includes('equation')) {
      subject = 'Math';
    }

    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      subject,
      userId: user.id,
      createdAt: new Date(),
    };

    setSavedNotes(prev => [newNote, ...prev]);
  };

  const handleDeleteNote = (id) => {
    setSavedNotes(prev => prev.filter(note => note.id !== id));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentView={currentView} 
        onViewChange={setCurrentView}
        notesCount={savedNotes.length}
      />
      
      <main className="h-[calc(100vh-120px)] md:h-[calc(100vh-80px)]">
        {currentView === 'chat' && (
          <ChatInterface onSaveNote={handleSaveNote} />
        )}
        {currentView === 'notes' && (
          <SavedNotes notes={savedNotes} onDeleteNote={handleDeleteNote} />
        )}
        {currentView === 'settings' && <Settings />}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;