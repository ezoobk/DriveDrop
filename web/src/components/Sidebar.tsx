'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScanLine, Droplets, Users, Settings, LogOut, Car, UserCog } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'الماسح الضوئي', icon: ScanLine },
    { href: '/dashboard/inventory', label: 'إدارة الزيوت', icon: Droplets },
    { href: '/dashboard/customers', label: 'سجل العملاء', icon: Users },
    { href: '/dashboard/staff', label: 'إدارة الموظفين', icon: UserCog },
    { href: '/dashboard/settings', label: 'إعدادات المحل', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-l border-slate-800 min-h-screen p-4 flex flex-col sticky top-0" dir="rtl">
      <div className="flex items-center gap-3 mb-10 px-2 mt-4">
        <div className="bg-sky-500 p-2 rounded-lg">
          <Car className="w-6 h-6 text-slate-950" />
        </div>
        <h1 className="text-xl font-bold text-white">مركز الوفاء</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href));
          
          return (
            <Link 
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <Link 
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">تسجيل الخروج</span>
        </Link>
      </div>
    </aside>
  );
}
