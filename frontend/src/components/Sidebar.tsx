import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, Users, User, BookOpen, Calendar, BarChart3, Settings, FileText } from 'lucide-react';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className = '' }) => {
  const { user } = useAuth();
  const location = useLocation();

  const getNavItems = () => {
    if (!user) return [];

    const baseItems = [
      { path: '/dashboard', label: 'Dashboard', icon: Home },
    ];

    switch (user.role) {
      case 'admin':
        return [
          ...baseItems,
          { path: '/admin/students', label: 'Students', icon: Users },
          { path: '/admin/teachers', label: 'Teachers', icon: User },
          { path: '/admin/pfe', label: 'PFE Projects', icon: BookOpen },
          { path: '/admin/pre-registrations', label: 'Pre-registrations', icon: FileText },
          { path: '/admin/stats', label: 'Statistics', icon: BarChart3 },
          { path: '/admin/settings', label: 'Settings', icon: Settings },
        ];
      case 'student':
        return [
          ...baseItems,
          { path: '/student/profile', label: 'Profile', icon: User },
          { path: '/student/schedule', label: 'Schedule', icon: Calendar },
          { path: '/student/results', label: 'Results', icon: BarChart3 },
          { path: '/student/pfe', label: 'PFE', icon: BookOpen },
        ];
      case 'teacher':
        return [
          ...baseItems,
          { path: '/teacher/classes', label: 'Classes', icon: BookOpen },
          { path: '/teacher/schedule', label: 'Schedule', icon: Calendar },
          { path: '/teacher/supervision', label: 'Supervision', icon: Users },
          { path: '/teacher/settings', label: 'Settings', icon: Settings },
        ];
      default:
        return baseItems;
    }
  };

  const navItems = getNavItems();

  return (
    <div className={`bg-white border-r border-gray-200 w-64 h-full ${className}`}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-600">Institute Platform</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User info at bottom */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {user?.profile.firstName} {user?.profile.lastName}
              </p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;