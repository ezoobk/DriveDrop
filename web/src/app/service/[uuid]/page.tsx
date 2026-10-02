'use client';

import { useState, use, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, User, Settings, Droplet, CheckCircle, Calendar, Save, ChevronDown, Search } from 'lucide-react';

export default function ServicePage({ params }: { params: Promise<{ uuid: string }> }) {
  const router = useRouter();
  const { uuid } = use(params);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Combobox state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mock Shop Oils Inventory
  const shopOils = [
    { id: 1, name: 'تويوتا الأصلي', grade: '5W-30', defaultMileage: 10000 },
    { id: 2, name: 'كاسترول ماجناتيك', grade: '10W-40', defaultMileage: 5000 },
    { id: 3, name: 'موبيل 1', grade: '5W-40', defaultMileage: 10000 },
    { id: 4, name: 'بترومين سوبر', grade: '20W-50', defaultMileage: 3000 },
    { id: 5, name: 'فولفو الترا', grade: '0W-20', defaultMileage: 15000 },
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
      oilType: 'تويوتا الأصلي 5W-30',
    }
  };

  const [form, setForm] = useState({
    currentMileage: '14850',
    nextMileage: '',
    selectedOilId: 1,
    oilFilter: true,
    airFilter: false,
  });

  const selectedOil = shopOils.find(oil => oil.id === form.selectedOilId);
  const filteredOils = shopOils.filter(oil => 
    oil.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    oil.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Auto-calculate next mileage based on current mileage + selected oil default
  useEffect(() => {
    const current = parseInt(form.currentMileage) || 0;
    if (selectedOil) {
      setForm(prev => ({ ...prev, nextMileage: (current + selectedOil.defaultMileage).toString() }));
    }
  }, [form.currentMileage, form.selectedOilId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans pb-20" dir="rtl">
      
      {/* Navbar */}
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center sticky top-0 z-10 gap-4 shadow-sm">
        <button 
          onClick={() => router.push('/dashboard')}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <ArrowRight className="w-6 h-6 text-slate-400" />
        </button>
        <h1 className="text-xl font-bold text-white">تحديث صيانة المركبة</h1>
      </nav>

      <main className="max-w-4xl mx-auto p-4 md:p-6 mt-4">
        
        {success ? (
          <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-12 text-center flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
            <CheckCircle className="w-24 h-24 text-green-400 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-2">تم تحديث بيانات السيارة بنجاح!</h2>
            <p className="text-slate-400">سينعكس التحديث فوراً في تطبيق العميل.</p>
            <p className="text-slate-500 mt-6 text-sm">جاري العودة للرئيسية...</p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Top Section: Car & Owner Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-sky-500/10 rounded-2xl flex items-center justify-center border border-sky-500/20">
                    <Settings className="w-7 h-7 text-sky-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{carData.make} {carData.model}</h2>
                    <p className="text-slate-400">{carData.year} - <span className="text-sky-400 font-mono" dir="ltr">{carData.plate}</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-slate-700/50 text-slate-300">
                  <User className="w-5 h-5 text-slate-500" />
                  <span className="font-bold">{carData.owner}</span>
                  <span className="text-slate-500 mx-2">|</span>
                  <span className="text-sm font-mono" dir="ltr">{carData.phone}</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  بيانات آخر صيانة
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-3 rounded-xl">
                    <p className="text-slate-500 text-xs mb-1">المسافة السابقة</p>
                    <p className="text-white font-bold text-lg">{carData.lastOilChange.mileage} <span className="text-sm text-slate-400 font-normal">كم</span></p>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl">
                    <p className="text-slate-500 text-xs mb-1">الزيت السابق</p>
                    <p className="text-sky-400 font-bold truncate">{carData.lastOilChange.oilType}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Oil Change Form */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 pb-4 border-b border-slate-800">
                <Droplet className="w-7 h-7 text-sky-400" />
                تسجيل صيانة جديدة
              </h3>

              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Searchable Combobox for Oil Type */}
                <div className="relative" ref={dropdownRef}>
                  <label className="block text-slate-300 mb-2 font-medium">الزيت المستخدم (اختر من المخزون)</label>
                  <div 
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer hover:border-sky-500 transition-colors"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-lg">{selectedOil?.name || 'اختر الزيت...'}</span>
                      {selectedOil && <span className="text-sky-400 text-sm">اللزوجة: {selectedOil?.grade} - يتغير كل {selectedOil?.defaultMileage} كم</span>}
                    </div>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute z-20 w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                      <div className="p-3 border-b border-slate-700 bg-slate-900 flex items-center gap-2">
                        <Search className="w-5 h-5 text-slate-500" />
                        <input
                          type="text"
                          autoFocus
                          placeholder="ابحث عن اسم الزيت أو اللزوجة..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-transparent text-white focus:outline-none"
                        />
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {filteredOils.length > 0 ? (
                          filteredOils.map(oil => (
                            <div 
                              key={oil.id}
                              className="p-4 hover:bg-slate-700 cursor-pointer border-b border-slate-700/50 last:border-0 flex justify-between items-center transition-colors"
                              onClick={() => {
                                setForm({ ...form, selectedOilId: oil.id });
                                setIsDropdownOpen(false);
                                setSearchQuery('');
                              }}
                            >
                              <div>
                                <p className="text-white font-bold">{oil.name}</p>
                                <p className="text-slate-400 text-sm">{oil.grade}</p>
                              </div>
                              <span className="text-sky-400 text-sm bg-sky-900/30 px-3 py-1 rounded-full">{oil.defaultMileage} كم</span>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-slate-400 text-center">لا توجد نتائج مطابقة</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Mileages */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">المسافة الحالية (كم)</label>
                    <input 
                      type="number" 
                      value={form.currentMileage}
                      onChange={(e) => setForm({...form, currentMileage: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-700 text-white text-2xl font-bold rounded-xl px-4 py-4 focus:outline-none focus:border-sky-500 transition-colors text-center"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-2 font-medium">
                      المسافة المقترحة القادمة (كم) 
                      <span className="text-xs text-sky-400 font-normal mr-2 bg-sky-900/30 px-2 py-1 rounded-full">محسوبة تلقائياً</span>
                    </label>
                    <input 
                      type="number" 
                      value={form.nextMileage}
                      onChange={(e) => setForm({...form, nextMileage: e.target.value})}
                      className="w-full bg-slate-950 border border-sky-900 text-sky-400 text-2xl font-bold rounded-xl px-4 py-4 focus:outline-none focus:border-sky-500 transition-colors text-center shadow-[0_0_15px_rgba(14,165,233,0.1)]"
                      required
                    />
                  </div>
                </div>

                {/* Filters Checkboxes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`flex items-center gap-4 cursor-pointer p-4 rounded-2xl border transition-colors ${form.oilFilter ? 'bg-sky-900/20 border-sky-500' : 'bg-slate-950 border-slate-800'}`}>
                    <input 
                      type="checkbox" 
                      checked={form.oilFilter}
                      onChange={(e) => setForm({...form, oilFilter: e.target.checked})}
                      className="w-6 h-6 rounded bg-slate-900 border-slate-700 text-sky-500 focus:ring-sky-500"
                    />
                    <span className={`font-medium text-lg ${form.oilFilter ? 'text-sky-400' : 'text-slate-300'}`}>تغيير فلتر الزيت (السيفون)</span>
                  </label>
                  
                  <label className={`flex items-center gap-4 cursor-pointer p-4 rounded-2xl border transition-colors ${form.airFilter ? 'bg-sky-900/20 border-sky-500' : 'bg-slate-950 border-slate-800'}`}>
                    <input 
                      type="checkbox" 
                      checked={form.airFilter}
                      onChange={(e) => setForm({...form, airFilter: e.target.checked})}
                      className="w-6 h-6 rounded bg-slate-900 border-slate-700 text-sky-500 focus:ring-sky-500"
                    />
                    <span className={`font-medium text-lg ${form.airFilter ? 'text-sky-400' : 'text-slate-300'}`}>تغيير فلتر الهواء</span>
                  </label>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full ${isSubmitting ? 'bg-sky-600 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-400'} text-slate-950 font-bold text-xl rounded-2xl py-5 transition-transform active:scale-[0.99] flex items-center justify-center gap-3 shadow-lg shadow-sky-500/20`}
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-4 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-6 h-6" />
                        اعتماد التغيير وإشعار العميل
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}
