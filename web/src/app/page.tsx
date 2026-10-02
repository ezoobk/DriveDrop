'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Wrench } from 'lucide-react';

export default function Login() {
  const [shopId, setShopId] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect to dashboard
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 font-sans dir-rtl" dir="rtl">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-md shadow-2xl">
        <div className="flex flex-col items-center mb-10">
          <div className="bg-sky-500/10 p-4 rounded-full mb-4">
            <Wrench className="w-12 h-12 text-sky-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">درايف دروب للمحلات</h1>
          <p className="text-slate-400 text-center">أدخل بيانات المركز المعتمد للوصول إلى لوحة التحكم</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-slate-300 mb-2 font-medium">رقم المركز (Shop ID)</label>
            <input 
              type="text" 
              value={shopId}
              onChange={(e) => setShopId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              placeholder="مثال: SHOP-1234"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2 font-medium">كلمة المرور</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-lg rounded-xl px-4 py-4 mt-4 transition-colors flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" />
            <span>تسجيل الدخول</span>
          </button>
        </form>
      </div>
    </div>
  );
}
