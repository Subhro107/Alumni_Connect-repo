import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthForm } from './components/Auth/AuthForm';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { AlumniDirectory } from './components/Directory/AlumniDirectory';
import { EventsManager } from './components/Events/EventsManager';
import { MentorshipHub } from './components/Mentorship/MentorshipHub';
import { DonationCenter } from './components/Donations/DonationCenter';
import { CareerCenter } from './components/Careers/CareerCenter';
import { ForumsList } from './components/Forums/ForumsList';
import { AdminDashboard } from './components/Admin/AdminDashboard';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'directory':
        return <AlumniDirectory />;
      case 'events':
        return <EventsManager />;
      case 'forums':
        return <ForumsList />;
      case 'mentorship':
        return <MentorshipHub />;
      case 'careers':
        return <CareerCenter />;
      case 'donations':
        return <DonationCenter />;
      case 'analytics':
      case 'announcements':
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <AuthForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex">
        <Sidebar 
          isOpen={isSidebarOpen}
          onNavigate={handleNavigate}
          currentView={currentView}
        />
        
        <main className={`
          flex-1 transition-all duration-300
          ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}
        `}>
          {renderCurrentView()}
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-20"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;