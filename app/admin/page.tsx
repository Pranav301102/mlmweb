"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface User {
  id: number;
  email: string;
  subscribed_at: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginStatus, setLoginStatus] = useState<{message: string, type: 'success' | 'error' | ''}>({
    message: '',
    type: ''
  });
  const [users, setUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    setIsLoggingIn(true);
    setLoginStatus({message: '', type: ''});

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsAuthenticated(true);
        setLoginStatus({
          message: 'Login successful!',
          type: 'success'
        });
        // Load emails after successful login
        await loadEmails(username, password);
      } else {
        setLoginStatus({
          message: data.error || 'Invalid credentials',
          type: 'error'
        });
      }
    } catch (error) {
      setLoginStatus({
        message: 'Connection error. Please try again.',
        type: 'error'
      });
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function loadEmails(username: string, password: string) {
    setIsLoadingUsers(true);
    try {
      const response = await fetch('/api/admin/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setUsers(data.users);
      } else {
        setLoginStatus({
          message: data.error || 'Failed to load emails',
          type: 'error'
        });
      }
    } catch (error) {
      setLoginStatus({
        message: 'Failed to load emails',
        type: 'error'
      });
    } finally {
      setIsLoadingUsers(false);
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F9F7F5] via-white to-[#F9F7F5] flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-[#004B57]">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  name="username" 
                  type="text" 
                  required 
                  className="bg-white"
                  disabled={isLoggingIn}
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  required 
                  className="bg-white"
                  disabled={isLoggingIn}
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#004B57] hover:bg-[#003845]"
                disabled={isLoggingIn}
              >
                {isLoggingIn ? 'Logging in...' : 'Login'}
              </Button>
              {loginStatus.message && (
                <p className={`text-sm text-center ${loginStatus.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                  {loginStatus.message}
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9F7F5] via-white to-[#F9F7F5] p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-[#004B57]">Admin Dashboard</h1>
          <Button 
            onClick={() => setIsAuthenticated(false)}
            variant="secondary"
          >
            Logout
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Email Subscribers ({users.length})
              {isLoadingUsers && <span className="text-sm font-normal">Loading...</span>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No email subscribers yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-semibold">ID</th>
                      <th className="text-left p-3 font-semibold">Email</th>
                      <th className="text-left p-3 font-semibold">Subscribed At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{user.id}</td>
                        <td className="p-3">{user.email}</td>
                        <td className="p-3">
                          {new Date(user.subscribed_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
