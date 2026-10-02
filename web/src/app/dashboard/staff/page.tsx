'use client';

import { useState } from 'react';
import { UserPlus, Shield, UserCog, Trash2, Edit2, ShieldCheck } from 'lucide-react';

export default function StaffPage() {
  const [staff, setStaff] = useState([
    { id: 1, name: 'سالم عبدالله', role: 'مدير النظام', phone: '0501112233', status: 'نشط' },
    { id: 2, name: 'محمود أحمد', role: 'فني صيانة', phone: '0559998877', status: 'نشط' },
    { id: 3, name: 'فهد محمد', role: 'موظف استقبال', phone: '0534445566', status: 'غير نشط' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <UserCog className="w-6 h-6 text-sky-400" />
            إدارة الموظفين
          </h1>
          <p className="text-slate-400">أضف العاملين في المركز، وحدد صلاحياتهم للوصول إلى النظام والماسح الضوئي.</p>
        </div>
        <button className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-colors flex items-center gap-2 shrink-0">
          <UserPlus className="w-5 h-5" />
          إضافة موظف جديد
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-950 border-b border-slate-800">
              <tr>
                <th className="p-4 text-slate-400 font-medium">اسم الموظف</th>
                <th className="p-4 text-slate-400 font-medium">الدور (الصلاحية)</th>
                <th className="p-4 text-slate-400 font-medium">رقم الجوال</th>
                <th className="p-4 text-slate-400 font-medium">الحالة</th>
                <th className="p-4 text-slate-400 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {staff.map(employee => (
                <tr key={employee.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-white">{employee.name}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      employee.role === 'مدير النظام' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      employee.role === 'فني صيانة' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {employee.role === 'مدير النظام' ? <ShieldCheck className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                      {employee.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate-300 font-mono" dir="ltr">{employee.phone}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      employee.status === 'نشط' ? 'text-green-400 bg-green-400/10' : 'text-slate-400 bg-slate-800'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${employee.status === 'نشط' ? 'bg-green-400' : 'bg-slate-500'}`} />
                      {employee.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors" disabled={employee.role === 'مدير النظام'}>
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
