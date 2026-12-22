import { useEffect, useRef, useState } from 'react';
import { Eye, MoreVertical, Pencil, Phone, Trash2, X, UserRound, CalendarDays } from 'lucide-react';
import { formatDate } from '@/utils/dates';
import type { Student } from '@/types/students';
import { Link, useNavigate } from 'react-router-dom';

interface StudentCardProps {
  student: Student;
  onViewDetails: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentCard({ student, onViewDetails, onEdit, onDelete }: StudentCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const initials = student.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0))
    .join('')
    .toUpperCase();

  const phoneLink = student.contact_number.replace(/\D/g, '');

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleClickOutside(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  function handleAction(callback: (student: Student) => void) {
    callback(student);
    setIsMenuOpen(false);
  }

  return (
    <article
      className={`
        relative w-full rounded-2xl border border-border
        bg-card p-4 shadow-sm transition-shadow
        hover:shadow-md
        ${isMenuOpen ? 'z-20' : 'z-0'}
      `}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="flex size-13 shrink-0 items-center justify-center rounded-full bg-primary/15 text-lg font-semibold text-primary">{initials}</div>

        {/* Student information */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-foreground">{student.name}</h3>

          <a href={`tel:${phoneLink}`} className="mt-1 flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <Phone size={14} />
            <span>{student.contact_number}</span>
          </a>
        </div>

        {/* Actions menu */}
        <div ref={menuRef} className="relative shrink-0">
          <button type="button" aria-label="Opções do aluno" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((previous) => !previous)} className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            {isMenuOpen ? <X size={20} /> : <MoreVertical size={20} />}
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-10 z-30 w-52 overflow-hidden rounded-xl border border-border bg-surface py-2 shadow-xl">
              <button type="button" onClick={() => navigate(`/alunos/${student.id}`)} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-foreground transition-colors hover:bg-muted">
                <Eye size={18} className="text-muted-foreground" />
                Visualizar detalhes
              </button>

              <button type="button" onClick={() => handleAction(onEdit)} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-foreground transition-colors hover:bg-muted">
                <Pencil size={18} className="text-muted-foreground" />
                Editar aluno
              </button>

              <div className="my-1 border-t border-border" />

              <button type="button" onClick={() => handleAction(onDelete)} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 transition-colors hover:bg-red-50">
                <Trash2 size={18} />
                Excluir aluno
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Additional information */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        {student.name_responsible && (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <UserRound size={14} />
            <span>Responsável: {student.name_responsible || 'Não informado'}</span>
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays size={14} />
          <span>Nascimento: {formatDate(String(student.date_birth))}</span>
        </span>
      </div>
    </article>
  );
}
