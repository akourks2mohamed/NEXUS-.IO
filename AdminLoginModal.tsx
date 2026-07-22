import React, { useState } from 'react';
import { Lock, Key, X, ShieldCheck } from 'lucide-react';
import { verifyAdminPassword } from '../services/api';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const isValid = await verifyAdminPassword(password.trim());
      if (isValid) {
        onSuccess();
        setPassword('');
        onClose();
      } else {
        setError('Incorrect password!');
      }
    } catch (err) {
      setError('An error occurred while verifying password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="max-w-sm w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 bg-orange-600/20 border border-orange-500/30 rounded-xl flex items-center justify-center mx-auto mb-4 text-orange-400">
          <Lock className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-black text-center text-white mb-1">
          Encrypted Admin Portal
        </h3>
        <p className="text-xs text-center text-slate-400 mb-6">
          Enter admin password to access the CMS controller (default: admin123).
        </p>

        {error && (
          <div className="bg-red-950/80 border border-red-800 text-red-300 text-xs font-bold p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Admin Password</label>
            <div className="relative">
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:border-orange-500 outline-none pr-8 pl-3 font-mono"
              />
              <Key className="w-4 h-4 text-slate-500 absolute right-2.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{loading ? 'Verifying...' : 'Access Admin CMS'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
