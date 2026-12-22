import { Home, UsersRound, CalendarDays, Wallet, Menu } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

type NavigationItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

const navigationItems: NavigationItem[] = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Alunos', path: '/alunos', icon: UsersRound },
  { label: 'Turmas', path: '/turmas', icon: CalendarDays },
  { label: 'Financeiro', path: '/financeiro', icon: Wallet },
  { label: 'Mais', path: '/mais', icon: Menu },
];

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background">
      <div className="mx-auto flex h-22.25 w-full items-center justify-around px-2">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `flex h-full flex-1 flex-col items-center justify-center gap-1.5 transition-colors ${isActive ? 'text-primary' : 'text-muted hover:text-foreground-secondary'}`}>
            <Icon size={23} strokeWidth={2} />

            <span className="text-[13px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
