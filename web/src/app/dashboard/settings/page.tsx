'use client';

import { useState } from 'react';
import { Settings, Save, MapPin, Clock } from 'lucide-react';

export default function SettingsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl mb-6">
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Settings className="w-6 h-6 text-sky-400" />
          إعدادات المحل
        </h1>
        <p className="text-slate-400">حدث بيانات المركز وساعات العمل لتظهر للعملاء في التطبيق.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-300 mb-2 font-medium">اسم المركز</label>
            <input 
              type="text" 
              defaultValue="مركز الوفاء للزيوت"
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-slate-300 mb-2 font-medium">رقم الهاتف</label>
            <input 
              type="text" 
              defaultValue="0501112233"
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-slate-300 mb-2 font-medium">
            <Clock className="w-4 h-4" />
            أوقات العمل
          </label>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" 
              defaultValue="08:00 صباحاً"
              placeholder="وقت الفتح"
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
            />
            <input 
              type="text" 
              defaultValue="10:00 مساءً"
              placeholder="وقت الإغلاق"
              className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-slate-300 mb-2 font-medium">
            <MapPin className="w-4 h-4" />
            الموقع الجغرافي
          </label>
          <input 
            type="text" 
            defaultValue="الرياض، طريق الملك فهد"
            className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 mb-2 focus:outline-none focus:border-sky-500 transition-colors"
          />
          <button type="button" className="text-sky-400 text-sm font-medium hover:underline">
            تحديث الموقع من الخريطة...
          </button>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <button 
            type="submit"
            disabled={isSubmitting}
            className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-3 rounded-xl transition-colors flex items-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                حفظ التغييرات
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
