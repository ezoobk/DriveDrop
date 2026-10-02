'use client';

import { Users, Search, Award } from 'lucide-react';

export default function CustomersPage() {
  const customers = [
    { id: 1, name: 'أحمد السائق', phone: '+966 50 123 4567', car: 'تويوتا كامري 2023', plate: 'أ ب ج 1234', visits: 4, lastVisit: '2023-10-15' },
    { id: 2, name: 'خالد عبدالله', phone: '+966 55 987 6543', car: 'هوندا أكورد 2020', plate: 'س ص ع 9876', visits: 1, lastVisit: '2023-11-02' },
    { id: 3, name: 'محمد فهد', phone: '+966 53 111 2222', car: 'هيونداي إلنترا 2021', plate: 'د هـ و 4567', visits: 12, lastVisit: '2023-09-20', vip: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Users className="w-6 h-6 text-sky-400" />
            سجل العملاء
          </h1>
          <p className="text-slate-400">تابع جميع عملائك، وتعرف على تاريخ زياراتهم، مع نظام الولاء للعملاء الدائمين.</p>
        </div>
        
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder="ابحث بالاسم، الرقم أو اللوحة..."
            className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
          />
          <Search className="w-5 h-5 text-slate-500 absolute left-3 top-3.5" />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-950 border-b border-slate-800">
              <tr>
                <th className="p-4 text-slate-400 font-medium">العميل</th>
                <th className="p-4 text-slate-400 font-medium">المركبة</th>
                <th className="p-4 text-slate-400 font-medium text-center">عدد الزيارات</th>
                <th className="p-4 text-slate-400 font-medium">آخر زيارة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {customers.map(customer => (
                <tr key={customer.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-white">{customer.name}</p>
                      {customer.vip && <Award className="w-4 h-4 text-amber-400" title="عميل متميز (VIP)" />}
                    </div>
                    <p className="text-slate-500 text-sm">{customer.phone}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-white">{customer.car}</p>
                    <p className="text-sky-400 text-sm font-mono" dir="ltr">{customer.plate}</p>
                  </td>
                  <td className="p-4 text-center">
                    <span className="bg-slate-950 px-3 py-1 rounded-full text-white font-bold border border-slate-700">
                      {customer.visits}
                    </span>
                  </td>
                  <td className="p-4 text-slate-300">{customer.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
