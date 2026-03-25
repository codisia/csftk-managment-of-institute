import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Layout from '../components/DashboardLayout';
import StatCard from '../components/StatCard';
import Table from '../components/Table';
import UserManagement from '../components/UserManagement';
import { Users, UserCheck, BookOpen, Calendar, TrendingUp, Award } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const getStatsCards = () => {
    switch (user?.role) {
      case 'admin':
        return [
          {
            title: 'Total Students',
            value: '1,240',
            icon: <Users className="h-8 w-8" />,
            trend: { value: 12, isPositive: true }
          },
          {
            title: 'Active Teachers',
            value: '86',
            icon: <UserCheck className="h-8 w-8" />,
            trend: { value: 5, isPositive: true }
          },
          {
            title: 'PFE Projects',
            value: '156',
            icon: <BookOpen className="h-8 w-8" />,
            trend: { value: 8, isPositive: true }
          },
          {
            title: 'Pre-registrations',
            value: '54',
            icon: <Calendar className="h-8 w-8" />,
            trend: { value: 3, isPositive: false }
          },
        ];
      case 'student':
        return [
          {
            title: 'Current Average',
            value: '14.8',
            icon: <TrendingUp className="h-8 w-8" />,
            trend: { value: 2.1, isPositive: true }
          },
          {
            title: 'Validated Credits',
            value: '108/120',
            icon: <Award className="h-8 w-8" />,
            trend: { value: 15, isPositive: true }
          },
          {
            title: 'PFE Status',
            value: 'Eligible',
            icon: <BookOpen className="h-8 w-8" />
          },
          {
            title: 'Notifications',
            value: '5',
            icon: <Calendar className="h-8 w-8" />,
            trend: { value: 1, isPositive: false }
          },
        ];
      case 'teacher':
        return [
          {
            title: 'Active Classes',
            value: '5',
            icon: <BookOpen className="h-8 w-8" />,
            trend: { value: 1, isPositive: true }
          },
          {
            title: 'Today Sessions',
            value: '3',
            icon: <Calendar className="h-8 w-8" />
          },
          {
            title: 'PFE Supervisions',
            value: '11',
            icon: <Users className="h-8 w-8" />,
            trend: { value: 4, isPositive: true }
          },
          {
            title: 'Pending Reviews',
            value: '7',
            icon: <UserCheck className="h-8 w-8" />,
            trend: { value: 2, isPositive: false }
          },
        ];
      default:
        return [];
    }
  };

  const getTableData = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { id: 1, name: 'Alice Johnson', status: 'Active', role: 'Student', lastLogin: '2024-01-15' },
          { id: 2, name: 'Bob Smith', status: 'Active', role: 'Teacher', lastLogin: '2024-01-14' },
          { id: 3, name: 'Carol Davis', status: 'Pending', role: 'Student', lastLogin: '2024-01-13' },
          { id: 4, name: 'David Wilson', status: 'Active', role: 'Student', lastLogin: '2024-01-12' },
          { id: 5, name: 'Eva Brown', status: 'Active', role: 'Teacher', lastLogin: '2024-01-11' },
        ];
      case 'student':
        return [
          { id: 1, course: 'CS101', grade: 'A', credits: 3, semester: 'Fall 2023' },
          { id: 2, course: 'CS201', grade: 'B+', credits: 4, semester: 'Fall 2023' },
          { id: 3, course: 'MATH101', grade: 'A-', credits: 3, semester: 'Spring 2024' },
          { id: 4, course: 'PHYS101', grade: 'B', credits: 4, semester: 'Spring 2024' },
        ];
      case 'teacher':
        return [
          { id: 1, class: 'CS101', students: 45, schedule: 'Mon/Wed 10:00', room: 'A101' },
          { id: 2, class: 'CS201', students: 38, schedule: 'Tue/Thu 14:00', room: 'B205' },
          { id: 3, class: 'CS301', students: 32, schedule: 'Fri 09:00', room: 'C103' },
        ];
      default:
        return [];
    }
  };

  const getTableColumns = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { key: 'name', header: 'Name', sortable: true },
          { key: 'role', header: 'Role', sortable: true },
          { key: 'status', header: 'Status', sortable: true },
          { key: 'lastLogin', header: 'Last Login', sortable: true },
        ];
      case 'student':
        return [
          { key: 'course', header: 'Course', sortable: true },
          { key: 'grade', header: 'Grade', sortable: true },
          { key: 'credits', header: 'Credits', sortable: false },
          { key: 'semester', header: 'Semester', sortable: true },
        ];
      case 'teacher':
        return [
          { key: 'class', header: 'Class', sortable: true },
          { key: 'students', header: 'Students', sortable: true },
          { key: 'schedule', header: 'Schedule', sortable: false },
          { key: 'room', header: 'Room', sortable: true },
        ];
      default:
        return [];
    }
  };

  const handleSort = (key: string, direction: 'asc' | 'desc') => {
    setSortKey(key);
    setSortDirection(direction);
  };

  const statsCards = getStatsCards();
  const tableData = getTableData();
  const tableColumns = getTableColumns();

  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.profile?.firstName}!
          </h1>
          <p className="text-gray-600">
            Here's what's happening in your institute today.
          </p>
        </div>

        {/* Admin User Management Section */}
        {user?.role === 'admin' && <UserManagement />}

        {/* Stats Cards */}
        {user?.role !== 'admin' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsCards.map((card, index) => (
              <StatCard
                key={index}
                title={card.title}
                value={card.value}
                icon={card.icon}
                trend={card.trend}
              />
            ))}
          </div>
        )}

        {/* Data Table */}
        {user?.role !== 'admin' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {user?.role === 'student' ? 'My Grades' : 'My Classes'}
            </h3>
            <Table
              columns={tableColumns}
              data={tableData}
              sortKey={sortKey}
              sortDirection={sortDirection}
              onSort={handleSort}
              emptyMessage="No data available"
            />
          </div>
        )}

        {/* Recent Activity */}
        {user?.role !== 'admin' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-sm text-gray-600">New student registration approved</p>
                <span className="text-xs text-gray-400">2h ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-gray-600">PFE project submitted</p>
                <span className="text-xs text-gray-400">4h ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <p className="text-sm text-gray-600">Schedule updated for CS101</p>
                <span className="text-xs text-gray-400">6h ago</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;