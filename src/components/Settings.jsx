import React from 'react';
import { User, Mail, Shield, Bell, Palette, Download } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Settings = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-50 rounded-lg">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-900">{user?.email}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type
              </label>
              <div className="flex items-center space-x-3">
                <Shield className="h-4 w-4 text-gray-400" />
                <span className="text-gray-900">Free Account</span>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-orange-50 rounded-lg">
              <Bell className="h-5 w-5 text-orange-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Study Reminders</h3>
                <p className="text-sm text-gray-600">Get reminded about your study sessions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">Note Updates</h3>
                <p className="text-sm text-gray-600">Notifications when notes are saved</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Palette className="h-5 w-5 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Appearance</h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Theme</h3>
              <div className="grid grid-cols-3 gap-3">
                <label className="relative cursor-pointer">
                  <input type="radio" name="theme" value="light" className="sr-only peer" defaultChecked />
                  <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-blue-600 peer-checked:bg-blue-50">
                    <div className="w-full h-8 bg-white border border-gray-200 rounded mb-2"></div>
                    <div className="space-y-1">
                      <div className="h-2 bg-gray-300 rounded"></div>
                      <div className="h-2 bg-gray-200 rounded"></div>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mt-2">Light</p>
                  </div>
                </label>

                <label className="relative cursor-pointer">
                  <input type="radio" name="theme" value="dark" className="sr-only peer" />
                  <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-blue-600 peer-checked:bg-blue-50">
                    <div className="w-full h-8 bg-gray-800 border border-gray-700 rounded mb-2"></div>
                    <div className="space-y-1">
                      <div className="h-2 bg-gray-600 rounded"></div>
                      <div className="h-2 bg-gray-700 rounded"></div>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mt-2">Dark</p>
                  </div>
                </label>

                <label className="relative cursor-pointer">
                  <input type="radio" name="theme" value="auto" className="sr-only peer" />
                  <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-blue-600 peer-checked:bg-blue-50">
                    <div className="w-full h-8 bg-gradient-to-r from-white to-gray-800 border border-gray-300 rounded mb-2"></div>
                    <div className="space-y-1">
                      <div className="h-2 bg-gray-400 rounded"></div>
                      <div className="h-2 bg-gray-500 rounded"></div>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mt-2">Auto</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Data & Privacy */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-50 rounded-lg">
              <Download className="h-5 w-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Data & Privacy</h2>
          </div>

          <div className="space-y-4">
            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <h3 className="font-medium text-gray-900">Export Data</h3>
              <p className="text-sm text-gray-600">Download all your notes and chat history</p>
            </button>

            <button className="w-full text-left p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
              <h3 className="font-medium text-red-700">Delete Account</h3>
              <p className="text-sm text-red-600">Permanently delete your account and all data</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;