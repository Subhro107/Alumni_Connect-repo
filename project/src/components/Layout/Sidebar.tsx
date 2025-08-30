import React from 'react';
import { 
  Home, 
  Users, 
  Calendar, 
  MessageSquare, 
  Heart, 
  Briefcase,
  UserCheck,
  BarChart3,
  Megaphone,
  Settings
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onNavigate: (view: string) => void;
  currentView: string;
}

const menuItems = {
  all: [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'directory', label: 'Alumni Directory', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'forums', label: 'Forums', icon: MessageSquare },
    { id: 'mentorship', label: 'Mentorship', icon: UserCheck },
    { id: 'careers', label: 'Career Center', icon: Briefcase },
  ],
  alumni: [
    { id: 'donations', label: 'Give Back', icon: Heart },
  ],
  admin: [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'admin', label: 'Admin Panel', icon: Settings },
  ]
};

export function Sidebar({ isOpen, onNavigate, currentView }: SidebarProps) {
  const { profile } = useAuth();

  const getMenuItems = () => {
    const items = [...menuItems.all];
    
    if (profile?.role === 'alumni') {
      items.push(...menuItems.alumni);
    }
    
    if (profile?.role === 'admin') {
      items.push(...menuItems.admin);
    }
    
    return items;
  };

  return (
    <aside className={`
      fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 transition-transform duration-300 z-30
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      w-64
    `}>
      <nav className="p-4 space-y-2">
        {getMenuItems().map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors
                ${isActive 
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}