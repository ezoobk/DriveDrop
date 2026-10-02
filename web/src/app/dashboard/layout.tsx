import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-300 font-sans" dir="rtl">
      {/* Sidebar for Desktop */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        {/* Mobile Header (Shows only on small screens) */}
        <header className="md:hidden bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-10 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">مركز الوفاء للزيوت</h1>
          {/* Mobile menu button could go here */}
        </header>

        <main className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
