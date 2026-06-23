import { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  FileText, 
  BookOpen, 
  Calendar, 
  Users, 
  Settings, 
  LogOut,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { showToast } from '../lib/toast';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout?: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const menuItems = [
    { id: 'Dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'Analytics', icon: TrendingUp, label: 'Analytics' },
    { id: 'Invoices', icon: FileText, label: 'Invoices' },
    { id: 'Reports', icon: BookOpen, label: 'Reports' },
    { id: 'Calendar', icon: Calendar, label: 'Calendar' },
    { id: 'Customers', icon: Users, label: 'Customers' },
    { id: 'Settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className="w-20 md:w-24 h-[calc(100vh-2rem)] my-4 ml-4 rounded-3xl bg-[#121212] border border-[#242424] flex flex-col items-center justify-between py-6 shrink-0 relative shadow-2xl z-20">
      {/* Brand Logo */}
      <div className="flex flex-col items-center justify-center">
        <motion.div 
          className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-white via-neutral-100 to-neutral-400 p-[1px] flex items-center justify-center shadow-lg shadow-black/40 cursor-pointer"
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
            {/* Elegant multi-faceted logo triangle shape inspired by stripe/linear */}
            <div className="relative w-6 h-6 flex items-center justify-center">
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-white rounded-full"></span>
              <span className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-white rounded-full"></span>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-neutral-400 rounded-sm rotate-45"></span>
              <span className="absolute top-0 left-0 w-2.5 h-2.5 bg-neutral-600 rounded-sm"></span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs list */}
      <nav className="flex-1 flex flex-col justify-center gap-4 w-full px-2" id="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isHovered = hoveredTab === item.id;

          return (
            <div
              key={item.id}
              className="relative flex justify-center group"
              onMouseEnter={() => setHoveredTab(item.id)}
              onMouseLeave={() => setHoveredTab(null)}
            >
              <button
                id={`sidebar-btn-${item.id.toLowerCase()}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-12 h-12 rounded-2xl flex items-center justify-center cursor-pointer transition-colors duration-200 ${
                  isActive 
                    ? 'text-[#0A0A0A]' 
                    : 'text-[#8E8E93] hover:text-white'
                }`}
              >
                {/* Background Slider Animation */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveBackground"
                    className="absolute inset-0 bg-white rounded-2xl shadow-lg"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Micro-hover highlights */}
                {isHovered && !isActive && (
                  <motion.div
                    layoutId="sidebarHoverBackground"
                    className="absolute inset-0 bg-white/5 rounded-2xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                <Icon className={`w-5 h-5 z-10 transition-transform duration-200 ${isHovered && !isActive ? 'scale-110' : ''}`} />
              </button>

              {/* Tooltip */}
              <div className="absolute left-20 ml-2 scale-0 group-hover:scale-100 transition-all duration-150 origin-left z-50 bg-[#121212]/95 border border-[#242424] text-white text-xs font-medium py-2 px-3 rounded-xl shadow-xl whitespace-nowrap pointer-events-none backdrop-blur-md flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Logout Action */}
      <div className="w-full px-2">
        <div className="relative flex justify-center group">
          <motion.button
            id="sidebar-btn-logout"
            onClick={() => {
              if (onLogout) {
                onLogout();
              } else {
                showToast("Sign Out triggered.", "info");
              }
            }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-[#8E8E93] hover:text-red-500 hover:bg-red-500/10 cursor-pointer transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
          
          <div className="absolute left-20 ml-2 scale-0 group-hover:scale-100 transition-all duration-150 origin-left z-50 bg-[#121212]/95 border border-[#242424] text-red-400 text-xs font-semibold py-2 px-3 rounded-xl shadow-xl whitespace-nowrap pointer-events-none backdrop-blur-md">
            Sign Out
          </div>
        </div>
      </div>
    </aside>
  );
}
