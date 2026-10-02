'use client';

import { useState } from 'react';
import { Droplets, Plus, Trash2, Edit2 } from 'lucide-react';

export default function InventoryPage() {
  const [oils, setOils] = useState([
    { id: 1, name: 'تويوتا الأصلي', grade: '5W-30', defaultMileage: 10000, price: 150 },
    { id: 2, name: 'كاسترول ماجناتيك', grade: '10W-40', defaultMileage: 5000, price: 110 },
    { id: 3, name: 'موبيل 1', grade: '5W-40', defaultMileage: 10000, price: 180 },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Droplets className="w-6 h-6 text-sky-400" />
            إدارة الزيوت
          </h1>
          <p className="text-slate-400">أضف أنواع الزيوت المتوفرة لديك والمسافة الافتراضية لكل نوع لتسريع عملية تسجيل الصيانة.</p>
        </div>
        <button className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-colors flex items-center gap-2 shrink-0">
          <Plus className="w-5 h-5" />
          إضافة زيت جديد
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-950 border-b border-slate-800">
              <tr>
                <th className="p-4 text-slate-400 font-medium">اسم الزيت</th>
                <th className="p-4 text-slate-400 font-medium">اللزوجة (Grade)</th>
                <th className="p-4 text-slate-400 font-medium">المسافة المقترحة (كم)</th>
                <th className="p-4 text-slate-400 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {oils.map(oil => (
                <tr key={oil.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-white">{oil.name}</td>
                  <td className="p-4 text-sky-400 font-mono" dir="ltr">{oil.grade}</td>
                  <td className="p-4 text-slate-300">{oil.defaultMileage.toLocaleString()} كم</td>
                  <td className="p-4 flex gap-2">
                    <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
