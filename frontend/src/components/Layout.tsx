import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Home, Users, BookOpen, Calendar, BarChart3 } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, signOut } = useAuth();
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
          { path: '/admin/pre-registrations', label: 'Pre-registrations', icon: Calendar },
          { path: '/admin/stats', label: 'Statistics', icon: BarChart3 },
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
        ];
      default:
        return baseItems;
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-900">Institute Platform</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-4 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User info and logout */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {user?.profile.firstName} {user?.profile.lastName}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <button
                onClick={signOut}
                className="p-1 text-gray-400 hover:text-gray-600"
                title="Sign out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;