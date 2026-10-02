'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ScanLine, Search, History } from 'lucide-react';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';

export default function Dashboard() {
  const [uuid, setUuid] = useState('');
  const router = useRouter();
  const [scanResult, setScanResult] = useState<string | null>(null);

  useEffect(() => {
    // Initialize QR Scanner when component mounts
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
        rememberLastUsedCamera: true
      },
      false
    );

    scanner.render(
      (decodedText) => {
        // Stop scanning after success to prevent multiple redirects
        scanner.clear();
        setScanResult(decodedText);
        router.push(`/service/${decodedText}`);
      },
      (error) => {
        // Scanning error (happens continuously as it tries to find a QR)
      }
    );

    // Cleanup on unmount
    return () => {
      scanner.clear().catch(e => console.error(e));
    };
  }, [router]);

  const handleManualScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (uuid.trim()) {
      router.push(`/service/${uuid}`);
    }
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

          {/* Actual QR Scanner */}
          <div className="bg-slate-950 border-2 border-dashed border-slate-700 rounded-2xl overflow-hidden relative min-h-[300px]">
            <div id="qr-reader" className="w-full h-full text-slate-300" />
            
            {/* Custom CSS overrides for html5-qrcode to match our dark theme */}
            <style jsx global>{`
              #qr-reader { border: none !important; }
              #qr-reader img { display: none; }
              #qr-reader__dashboard_section_csr span { color: #94a3b8 !important; }
              #qr-reader__dashboard_section_swaplink { color: #38bdf8 !important; text-decoration: none; }
              #html5-qrcode-button-camera-permission { 
                background: #0ea5e9; color: #0f172a; padding: 8px 16px; border-radius: 8px; font-weight: bold; border: none; margin: 10px; cursor: pointer;
              }
              #html5-qrcode-button-camera-stop {
                background: #ef4444; color: white; padding: 8px 16px; border-radius: 8px; font-weight: bold; border: none; margin: 10px; cursor: pointer;
              }
            `}</style>
          </div>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px bg-slate-800 flex-1" />
            <span className="text-slate-500 text-sm font-medium">أو الإدخال اليدوي للمعرف</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>

          <form onSubmit={handleManualScan} className="flex gap-4">
            <input 
              type="text" 
              value={uuid}
              onChange={(e) => setUuid(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              placeholder="أدخل الـ UUID الخاص بالسيارة..."
            />
            <button 
              type="submit"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 rounded-xl transition-colors flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              بحث
            </button>
          </form>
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
