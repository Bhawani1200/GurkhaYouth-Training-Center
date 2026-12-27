import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminApi } from '../../services/api';

type AuthMode = 'signin' | 'register';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setSuccess('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const cleanUsername = username.trim();
    if (cleanUsername.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setLoading(true);
      try {
        await adminApi.registerAuth(cleanUsername, password);
        setMode('signin');
        setPassword('');
        setConfirmPassword('');
        setUsername(cleanUsername);
        setSuccess(`Admin "${cleanUsername}" registered successfully! Please sign in.`);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Registration failed. Please try again.');
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const data = await adminApi.loginAuth(cleanUsername, password);
      if (data?.token) {
        localStorage.setItem('gy_admin_token', data.token);
        localStorage.setItem('gy_admin_user', data.username || cleanUsername);
        navigate('/admin', { replace: true });
      } else {
        setError('Unexpected response from authentication server.');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F2F7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-100 shadow-lg p-7 sm:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#E7F8F0] text-[#165B38] text-2xl font-bold mb-3">
            GY
          </div>
          <h1 className="font-heading text-3xl font-bold text-[#0F172A]">
            GurkhaYouth<span className="text-[#165B38]">.</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">Training Center Admin Portal</p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#F3F2F7] rounded-xl mb-6">
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
              mode === 'signin'
                ? 'bg-[#E7F8F0] text-[#165B38] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-[#E7F8F0] text-[#165B38] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            Register Admin
          </button>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-[#E7F8F0] border border-[#165B38]/20 text-[#165B38] text-sm font-medium">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">Username</label>
            <input
              type="text"
              required
              minLength={3}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#165B38]/30 focus:border-[#165B38]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#165B38]/30 focus:border-[#165B38]"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">Confirm Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#165B38]/30 focus:border-[#165B38]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#165B38] hover:bg-[#11472c] disabled:opacity-60 text-white font-semibold text-base shadow-sm transition-colors"
          >
            {loading
              ? mode === 'register'
                ? 'Registering...'
                : 'Signing In...'
              : mode === 'register'
              ? 'Create Admin Account'
              : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm font-medium text-slate-500 hover:text-[#165B38] transition-colors">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};
