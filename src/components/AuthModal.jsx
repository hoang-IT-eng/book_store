import { useState } from 'react';
import api from '../api';

export default function AuthModal({ onClose, onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await api.post('/users/login', { email: form.email, password: form.password });
        if (res.data.error) { setError(res.data.error); return; }
        localStorage.setItem('token', res.data.token);
        onLogin(res.data.user);
        onClose();
      } else {
        const res = await api.post('/users/register', form);
        if (res.data.error) { setError(res.data.error); return; }
        setMode('login');
        setError('Đăng ký thành công! Vui lòng đăng nhập.');
      }
    } catch {
      setError('Lỗi kết nối server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span>{mode === 'login' ? '🔐 Đăng nhập' : '📝 Đăng ký'}</span>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {mode === 'register' && (
            <input name="name" placeholder="Họ tên" value={form.name} onChange={handle} />
          )}
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle} />
          <input name="password" type="password" placeholder="Mật khẩu" value={form.password} onChange={handle} />
          {error && <p className="modal-error">{error}</p>}
          <button className="modal-btn" onClick={submit} disabled={loading}>
            {loading ? 'Đang xử lý...' : mode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
          </button>
          <p className="modal-switch">
            {mode === 'login' ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
            <span onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
              {mode === 'login' ? 'Đăng ký' : 'Đăng nhập'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
