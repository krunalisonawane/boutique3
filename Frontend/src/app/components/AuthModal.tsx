import React, { useState } from 'react';
import { api } from '../api';
import { Modal } from './Modal';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isLogin) {
        await api.login({ email: formData.email, password: formData.password });
      } else {
        await api.register(formData);
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="text-gray-500 text-sm italic">Experience the art of luxury fashion</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-xs font-semibold tracking-widest text-gray-400 mb-1">NAME</label>
            <input
              type="text"
              required
              className="w-full border-b border-gray-200 py-2 focus:border-[#C9A14A] outline-none transition-colors"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        )}
        <div>
          <label className="block text-xs font-semibold tracking-widest text-gray-400 mb-1">EMAIL</label>
          <input
            type="email"
            required
            className="w-full border-b border-gray-200 py-2 focus:border-[#C9A14A] outline-none transition-colors"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold tracking-widest text-gray-400 mb-1">PASSWORD</label>
          <input
            type="password"
            required
            className="w-full border-b border-gray-200 py-2 focus:border-[#C9A14A] outline-none transition-colors"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        {!isLogin && (
          <div>
            <label className="block text-xs font-semibold tracking-widest text-gray-400 mb-1 uppercase">JOIN AS</label>
            <select
              className="w-full border-b border-gray-200 py-2 focus:border-[#C9A14A] outline-none transition-colors bg-white text-sm"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="user">Customer</option>
              <option value="seller">Seller / Designer</option>
            </select>
          </div>
        )}

        {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-4 mt-6 hover:bg-[#C9A14A] transition-colors tracking-widest text-sm font-medium"
        >
          {loading ? 'PROCESSING...' : isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-xs text-gray-400 hover:text-black transition-colors tracking-widest"
        >
          {isLogin ? "DON'T HAVE AN ACCOUNT? REGISTER" : "ALREADY HAVE AN ACCOUNT? LOGIN"}
        </button>
      </div>
    </Modal>
  );
};
