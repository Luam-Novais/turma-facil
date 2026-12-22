import { Bell, GraduationCap } from 'lucide-react';

interface StudentsHeaderProps {
  userName?: string;
  avatarUrl?: string;
}

export function StudentsHeader({
  userName = 'Administrador',
  avatarUrl,
}: StudentsHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border px-5 md:px-8">
      <div className="flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <GraduationCap size={21} />
        </div>

        <span className="text-lg font-bold tracking-tight">
          Turma Fácil
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notificações"
          className="relative flex size-9 items-center justify-center rounded-full text-foreground-secondary hover:bg-surface-hover"
        >
          <Bell size={19} />

          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger" />
        </button>

        <button
          type="button"
          aria-label="Perfil do usuário"
          className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-primary-subtle text-sm font-semibold text-primary"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={userName}
              className="size-full object-cover"
            />
          ) : (
            userName.charAt(0).toUpperCase()
          )}
        </button>
      </div>
    </header>
  );
}