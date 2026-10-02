'use client';

import { useState, use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, User, Settings, Droplet, CheckCircle, Calendar, Save } from 'lucide-react';

export default function ServicePage({ params }: { params: Promise<{ uuid: string }> }) {
  const router = useRouter();
  const { uuid } = use(params);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Mock Shop Oils Inventory
  const shopOils = [
    { id: 1, name: 'تويوتا الأصلي - 5W-30', defaultMileage: 10000 },
    { id: 2, name: 'كاسترول ماجناتيك - 10W-40', defaultMileage: 5000 },
    { id: 3, name: 'موبيل 1 - 5W-40', defaultMileage: 10000 },
    { id: 4, name: 'زيت عادي - 20W-50', defaultMileage: 3000 },
  ];

  // Mock Data representing the scanned car
  const carData = {
    uuid: uuid,
    make: 'تويوتا',
    model: 'كامري',
    year: '2023',
    plate: 'أ ب ج 1234',
    owner: 'أحمد السائق',
    phone: '+966 50 123 4567',
    lastOilChange: {
      date: '2023-10-15',
      mileage: '12500',
      oilType: '5W-30',
    }
  };

  const [form, setForm] = useState({
    currentMileage: '14850',
    nextMileage: '',
    selectedOilId: 1,
    oilFilter: true,
    airFilter: false,
  });

  // Auto-calculate next mileage based on current mileage + selected oil default
  useEffect(() => {
    const current = parseInt(form.currentMileage) || 0;
    const selectedOil = shopOils.find(oil => oil.id === form.selectedOilId);
    if (selectedOil) {
      setForm(prev => ({ ...prev, nextMileage: (current + selectedOil.defaultMileage).toString() }));
    }
  }, [form.currentMileage, form.selectedOilId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans pb-20" dir="rtl">
      
      {/* Navbar */}
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center sticky top-0 z-10 gap-4">
        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <ArrowRight className="w-6 h-6 text-slate-400" />
        </button>
        <h1 className="text-xl font-bold text-white">تحديث صيانة المركبة</h1>
      </nav>

      <main className="max-w-5xl mx-auto p-6 mt-6">
        
        {success ? (
          <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-12 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
            <CheckCircle className="w-24 h-24 text-green-400 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-2">تم تحديث بيانات السيارة بنجاح!</h2>
            <p className="text-slate-400">سينعكس التحديث فوراً في تطبيق العميل.</p>
            <p className="text-slate-500 mt-6 text-sm">جاري العودة للرئيسية...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Right Column: Car Details */}
            <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-gradient-to-br from-sky-900 to-slate-900 border border-sky-900 rounded-3xl p-6 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-slate-950/50 rounded-2xl flex items-center justify-center">
                    <Settings className="w-8 h-8 text-sky-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{carData.make} {carData.model}</h2>
                    <p className="text-sky-400 font-medium" dir="ltr">{carData.plate}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950/50 p-3 rounded-xl text-center">
                    <p className="text-slate-400 text-xs mb-1">سنة الصنع</p>
                    <p className="text-white font-bold">{carData.year}</p>
                  </div>
                  <div className="bg-slate-950/50 p-3 rounded-xl text-center">
                    <p className="text-slate-400 text-xs mb-1">UUID</p>
                    <p className="text-white font-bold text-xs truncate" title={carData.uuid}>...{carData.uuid.slice(-6)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-slate-400" />
                  بيانات المالك
                </h3>
                <p className="text-white font-medium">{carData.owner}</p>
                <p className="text-slate-400 text-sm">{carData.phone}</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  آخر صيانة مسجلة
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">التاريخ:</span>
                    <span className="text-white">{carData.lastOilChange.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">المسافة السابقة:</span>
                    <span className="text-white">{carData.lastOilChange.mileage} كم</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">نوع الزيت:</span>
                    <span className="text-white">{carData.lastOilChange.oilType}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Left Column: Input Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                  <Droplet className="w-7 h-7 text-sky-400" />
                  تسجيل صيانة جديدة
                </h3>

                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">نوع الزيت المستخدم (من مخزونك)</label>
                    <select 
                      value={form.selectedOilId}
                      onChange={(e) => setForm({...form, selectedOilId: parseInt(e.target.value)})}
                      className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                    >
                      {shopOils.map(oil => (
                        <option key={oil.id} value={oil.id}>{oil.name} (التغيير بعد {oil.defaultMileage} كم)</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-300 mb-2 font-medium">المسافة الحالية (كم)</label>
                      <input 
                        type="number" 
                        value={form.currentMileage}
                        onChange={(e) => setForm({...form, currentMileage: e.target.value})}
                        className="w-full bg-slate-950 border border-slate-700 text-white text-xl font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-2 font-medium">المسافة المقترحة القادمة (كم) <span className="text-xs text-sky-400 font-normal">(محسوبة تلقائياً)</span></label>
                      <input 
                        type="number" 
                        value={form.nextMileage}
                        onChange={(e) => setForm({...form, nextMileage: e.target.value})}
                        className="w-full bg-slate-950 border border-sky-900 text-sky-400 text-xl font-bold rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                    <label className="flex items-center gap-4 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={form.oilFilter}
                        onChange={(e) => setForm({...form, oilFilter: e.target.checked})}
                        className="w-6 h-6 rounded bg-slate-900 border-slate-700 text-sky-500 focus:ring-sky-500"
                      />
                      <span className="text-white font-medium text-lg">تم تغيير فلتر الزيت (السيفون)</span>
                    </label>
                    
                    <label className="flex items-center gap-4 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={form.airFilter}
                        onChange={(e) => setForm({...form, airFilter: e.target.checked})}
                        className="w-6 h-6 rounded bg-slate-900 border-slate-700 text-sky-500 focus:ring-sky-500"
                      />
                      <span className="text-white font-medium text-lg">تم تغيير فلتر الهواء</span>
                    </label>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full ${isSubmitting ? 'bg-sky-600 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-400'} text-slate-950 font-bold text-xl rounded-2xl py-5 transition-colors flex items-center justify-center gap-3`}
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-4 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Save className="w-6 h-6" />
                          اعتماد وحفظ الصيانة
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
