import {
  LayoutDashboard,
  Building2,
  GraduationCap,
  ClipboardList,
  BarChart3,
  Bell,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-950 text-white h-screen p-6">
      <h1 className="text-2xl font-bold text-violet-500">
        WorkPulse
      </h1>

      <nav className="mt-10 space-y-4">

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <LayoutDashboard size={20}/>
          Dashboard
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <ClipboardList size={20}/>
          Solicitações
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <Building2 size={20}/>
          Empresas
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <GraduationCap size={20}/>
          Instituições
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <BarChart3 size={20}/>
          Analytics
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <Bell size={20}/>
          Alertas
        </div>

        <div className="flex items-center gap-3 cursor-pointer hover:text-violet-400">
          <Settings size={20}/>
          Configurações
        </div>

      </nav>
    </aside>
  );
}