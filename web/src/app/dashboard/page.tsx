'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ScanLine, Search, History } from 'lucide-react';

export default function Dashboard() {
  const [uuid, setUuid] = useState('');
  const router = useRouter();

  const handleManualScan = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUuid = uuid.trim() || 'mock_car_uuid_12345';
    router.push(`/service/${finalUuid}`);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      
      {/* Scanner Section */}
      <div className="xl:col-span-2 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">الماسح الضوئي الذكي</h2>
            <p className="text-slate-400">وجه الكاميرا نحو رمز الـ QR الخاص بسيارة العميل</p>
          </div>

          {/* Mock Camera View */}
          <div className="w-full aspect-video bg-slate-950 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group">
            <ScanLine className="w-16 h-16 text-slate-600 group-hover:text-sky-500 transition-colors mb-4" />
            <p className="text-slate-500">ميزة مسح الكاميرا معطلة مؤقتاً للتجربة</p>
            <div className="absolute top-0 left-0 w-full h-1 bg-sky-500 shadow-[0_0_15px_#0ea5e9] animate-[scan_2s_ease-in-out_infinite]" />
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px bg-slate-800 flex-1" />
            <span className="text-slate-500 text-sm font-medium">أو الإدخال اليدوي للمعرف</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>

          <div className="flex gap-4">
            <input 
              type="text" 
              defaultValue="mock_car_uuid_12345"
              className="flex-1 bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              placeholder="أدخل الـ UUID الخاص بالسيارة..."
            />
            <a 
              href="/service/mock_car_uuid_12345"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 rounded-xl transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              بحث
            </a>
          </div>
        </div>
      </div>

      {/* Sidebar / Stats */}
      <div className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <History className="w-5 h-5 text-sky-400" />
            أحدث العمليات
          </h3>
          
          <div className="space-y-4">
            {[
              { time: 'قبل ١٠ دقائق', car: 'تويوتا كامري - 2023', plate: 'أ ب ج 1234' },
              { time: 'قبل ٤٥ دقيقة', car: 'هوندا أكورد - 2020', plate: 'س ص ع 9876' },
              { time: 'قبل ساعتين', car: 'هيونداي إلنترا - 2021', plate: 'د هـ و 4567' },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <p className="text-white font-medium">{log.car}</p>
                  <p className="text-slate-500 text-sm text-left" dir="ltr">{log.plate}</p>
                </div>
                <span className="text-slate-500 text-xs">{log.time}</span>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl transition-colors text-sm font-medium">
            عرض السجل الكامل
          </button>
        </div>
      </div>

    </div>
  );
}
