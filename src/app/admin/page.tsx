'use client';

import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/primitives/Card';
import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Badge } from '@/components/primitives/Badge';

// Mock data for admin dashboard
const mockUsers = [
  { id: '1', email: 'user1@example.com', role: 'user', createdAt: '2024-01-01', lastActive: '2024-01-15' },
  { id: '2', email: 'user2@example.com', role: 'moderator', createdAt: '2024-01-02', lastActive: '2024-01-14' },
  { id: '3', email: 'user3@example.com', role: 'admin', createdAt: '2024-01-03', lastActive: '2024-01-15' },
];

const mockFlags = [
  { id: '1', confessionId: '1', reason: 'inappropriate_content', reporter: 'user1', status: 'pending' },
  { id: '2', confessionId: '2', reason: 'spam', reporter: 'user2', status: 'resolved' },
];

const mockLogs = [
  { id: '1', action: 'USER_LOGIN', userId: '1', timestamp: '2024-01-15T10:30:00Z', details: 'Successful login' },
  { id: '2', action: 'CONFESSION_CREATED', userId: '2', timestamp: '2024-01-15T09:15:00Z', details: 'New confession submitted' },
  { id: '3', action: 'VOTE_CAST', userId: '1', timestamp: '2024-01-15T08:45:00Z', details: 'Voted PLUR on confession 3' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'flags' | 'logs' | 'settings'>('users');
  const [settings, setSettings] = useState({
    MIN_VOTES: 25,
    MAJORITY_PCT: 0.60,
    DISCLAIMER_TEXT: 'Welcome to Rave Confessions. Share your experiences anonymously and let the community decide what\'s PLUR.',
  });

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      // In real app, make API call here
      // await fetch(`/api/admin/users/${userId}/role`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ role: newRole }),
      // });
      
      console.log(`Changed user ${userId} role to ${newRole}`);
    } catch (error) {
      console.error('Role change failed:', error);
    }
  };

  const handleSettingsUpdate = async () => {
    try {
      // In real app, make API call here
      // await fetch('/api/admin/settings', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(settings),
      // });
      
      console.log('Settings updated:', settings);
    } catch (error) {
      console.error('Settings update failed:', error);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="destructive">Admin</Badge>;
      case 'moderator':
        return <Badge variant="default">Moderator</Badge>;
      default:
        return <Badge variant="secondary">User</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'resolved':
        return <Badge variant="default">Resolved</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="text-4xl mb-4">⚙️</div>
          <h1 className="text-3xl font-bold gradient-text">
            Admin Tools
          </h1>
          <p className="text-textSecondary">
            System administration and user management
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-surfaceElevated p-1 rounded-lg">
          {[
            { key: 'users', label: 'Users' },
            { key: 'flags', label: 'Flags' },
            { key: 'logs', label: 'Logs' },
            { key: 'settings', label: 'Settings' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'users' | 'flags' | 'logs' | 'settings')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-plurPink text-white'
                  : 'text-textSecondary hover:text-textPrimary hover:bg-surfaceHover'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Email</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Role</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Created</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Last Active</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border">
                        <td className="p-4 text-sm text-textPrimary">{user.email}</td>
                        <td className="p-4">{getRoleBadge(user.role)}</td>
                        <td className="p-4 text-sm text-textSecondary">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4 text-sm text-textSecondary">
                          {new Date(user.lastActive).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                            className="bg-surface border border-border rounded px-2 py-1 text-sm"
                          >
                            <option value="user">User</option>
                            <option value="moderator">Moderator</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Flags Tab */}
        {activeTab === 'flags' && (
          <Card>
            <CardHeader>
              <CardTitle>Content Flags</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Confession ID</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Reason</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Reporter</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Status</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockFlags.map((flag) => (
                      <tr key={flag.id} className="border-b border-border">
                        <td className="p-4 text-sm text-textPrimary">{flag.confessionId}</td>
                        <td className="p-4 text-sm text-textSecondary">{flag.reason}</td>
                        <td className="p-4 text-sm text-textSecondary">{flag.reporter}</td>
                        <td className="p-4">{getStatusBadge(flag.status)}</td>
                        <td className="p-4">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              Review
                            </Button>
                            <Button size="sm" variant="destructive">
                              Dismiss
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Logs Tab */}
        {activeTab === 'logs' && (
          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border">
                    <tr>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Action</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">User ID</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Timestamp</th>
                      <th className="text-left p-4 text-sm font-medium text-textSecondary">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockLogs.map((log) => (
                      <tr key={log.id} className="border-b border-border">
                        <td className="p-4 text-sm text-textPrimary">{log.action}</td>
                        <td className="p-4 text-sm text-textSecondary">{log.userId}</td>
                        <td className="p-4 text-sm text-textSecondary">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td className="p-4 text-sm text-textSecondary">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Minimum Votes"
                  type="number"
                  value={settings.MIN_VOTES}
                  onChange={(e) => setSettings(prev => ({ ...prev, MIN_VOTES: parseInt(e.target.value) || 0 }))}
                  helperText="Minimum votes required before a confession can be classified"
                />
                
                <Input
                  label="Majority Percentage"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={settings.MAJORITY_PCT}
                  onChange={(e) => setSettings(prev => ({ ...prev, MAJORITY_PCT: parseFloat(e.target.value) || 0 }))}
                  helperText="Percentage threshold for PLUR classification (0.60 = 60%)"
                />
                
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Disclaimer Text
                  </label>
                  <textarea
                    value={settings.DISCLAIMER_TEXT}
                    onChange={(e) => setSettings(prev => ({ ...prev, DISCLAIMER_TEXT: e.target.value }))}
                    className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-textPrimary placeholder:text-textTertiary focus:outline-none focus:ring-2 focus:ring-plurPink focus:ring-offset-2 focus:ring-offset-ink"
                    rows={3}
                  />
                </div>
                
                <Button onClick={handleSettingsUpdate} variant="plur">
                  Update Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
