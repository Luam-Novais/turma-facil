import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { UserRound, X, Pencil, AlertTriangle, Trash2 } from 'lucide-react';
import type { Student, StudentDTO } from '@/types/students';
import { useCreateStudent, useDeleteStudent, useUpdateStudent } from '../services/student.queries';
import { data } from 'react-router-dom';
import { useModalStore } from '@/stores/modal.store';

interface StudentFormProps {
  student?: Student;
  onSubmit: (data: StudentDTO | Student) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function StudentForm({ student, onSubmit, onCancel, isSubmitting = false, submitLabel = 'Cadastrar aluno' }: StudentFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentDTO>({
    defaultValues: {
      name: '',
      contact_number: '',
      date_birth: '',
      name_responsible: '',
    },
  });

  useEffect(() => {
    reset({
      name: student?.name ?? '',
      contact_number: student?.contact_number ?? '',
      date_birth: student?.date_birth instanceof Date ? student.date_birth.toISOString().slice(0, 10) : student?.date_birth ?? '',
      name_responsible: student?.name_responsible ?? '',
    });
  }, [student, reset]);

  const inputClassName = `
    h-12 w-full rounded-xl border border-border
    bg-background px-4 text-sm text-foreground
    outline-none transition-colors
    placeholder:text-muted-foreground
    focus:border-primary
  `;

  const labelClassName = 'mb-2 block text-sm font-medium text-foreground';
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <div>
        <label className={labelClassName}>
          Nome completo <span className="text-red-500">*</span>
        </label>

        <input
          {...register('name', {
            required: 'Informe o nome do aluno.',
            minLength: {
              value: 3,
              message: 'O nome deve ter pelo menos 3 caracteres.',
            },
          })}
          placeholder="Digite o nome completo"
          className={inputClassName}
        />

        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <label className={labelClassName}>
          Telefone de contato <span className="text-red-500">*</span>
        </label>

        <input
          {...register('contact_number', {
            required: 'Informe o telefone de contato.',
            validate: (value) => value.replace(/\D/g, '').length >= 10 || 'Informe um telefone válido.',
          })}
          type="tel"
          placeholder="(00) 00000-0000"
          className={inputClassName}
        />

        {errors.contact_number && <p className="mt-1 text-xs text-red-500">{errors.contact_number.message}</p>}
      </div>

      <div>
        <label className={labelClassName}>
          Data de nascimento <span className="text-red-500">*</span>
        </label>

        <input {...register('date_birth')} type="date" className={inputClassName} />

        {errors.date_birth && <p className="mt-1 text-xs text-red-500">{errors.date_birth.message}</p>}
      </div>

      <div>
        <label className={labelClassName}>
          Nome do responsável
          <span className="ml-1 text-xs font-normal text-muted-foreground">(se houver)</span>
        </label>

        <input {...register('name_responsible')} placeholder="Nome do responsável" className={inputClassName} />
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} disabled={isSubmitting} className="h-12 rounded-xl border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50">
          Cancelar
        </button>

        <button type="submit" disabled={isSubmitting} className="h-12 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50">
          {isSubmitting ? 'Salvando...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

interface CreateStudendtModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: StudentDTO) => void;
  isSubmitting?: boolean;
}

export function StudendtCreateModal({ open, onClose, isSubmitting = false }: CreateStudendtModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const createStudent = useCreateStudent();

  useEffect(() => {
    if (!open) {
      setIsVisible(false);
      return;
    }

    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !isSubmitting) {
        handleClose();
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, [open, isSubmitting]);

  function handleClose() {
    if (isSubmitting) return;

    setIsVisible(false);

    closeTimer.current = setTimeout(() => {
      onClose();
    }, 250);
  }
  function handleSubmit(data: StudentDTO) {
    createStudent.mutate(data);
    onClose()
  }

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  }

  if (!open) return null;

  return (
    <div
      onMouseDown={handleBackdropClick}
      className={`
        fixed inset-0 z-50 flex items-end justify-center
        bg-black/40 transition-opacity duration-250
        ${isVisible ? 'opacity-100' : 'opacity-0'}
      `}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-modal-title"
        className={`
          flex max-h-[92dvh] w-full max-w-xl flex-col
          rounded-t-3xl border border-border bg-surface pb-30 shadow-2xl
          transition-transform duration-250 ease-out
          ${isVisible ? 'translate-y-0' : 'translate-y-full'}
        `}
      >
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-border px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UserRound size={22} />
            </div>

            <div>
              <h2 id="student-modal-title" className="text-lg font-semibold text-foreground">
                Novo aluno
              </h2>

              <p className="text-xs text-muted-foreground">Preencha os dados para cadastrar um aluno.</p>
            </div>
          </div>

          <button type="button" onClick={handleClose} disabled={isSubmitting} aria-label="Fechar modal" className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <X size={20} />
          </button>
        </header>

        {/* Form */}
        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-6">
          <StudentForm onSubmit={handleSubmit} onCancel={handleClose} isSubmitting={isSubmitting} />
        </div>
      </section>
    </div>
  );
}

interface StudentEditModalProps {
  open: boolean;
  student: Student | null;
  onClose: () => void;
  onSubmit: (data: StudentDTO) => void;
  isSubmitting?: boolean;
}

export function StudentUpdateModal({ open, student, onClose, isSubmitting = false }: StudentEditModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const updateStudent = useUpdateStudent();
  useEffect(() => {
    if (!open) {
      setIsVisible(false);
      return;
    }

    const frame = requestAnimationFrame(() => setIsVisible(true));
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, isSubmitting, onClose]);
  function handleUpdate(data: StudentDTO | Student) {
    updateStudent.mutate({ student_id: String(student!.id), data });
    onClose()
  }
  if (!open || !student) return null;

  return (
    <div
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
      className={`fixed inset-0 z-50 flex items-end justify-center bg-black/40 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="student-edit-title" className={`flex max-h-[92dvh] w-full max-w-xl flex-col rounded-t-3xl border border-border bg-surface pb-30 shadow-2xl transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
        <header className="flex shrink-0 items-center justify-between border-b border-border px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Pencil size={21} />
            </div>

            <div>
              <h2 id="student-edit-title" className="text-lg font-semibold text-foreground">
                Editar aluno
              </h2>

              <p className="text-xs text-muted-foreground">Atualize os dados de {student.name}.</p>
            </div>
          </div>

          <button type="button" onClick={onClose} disabled={isSubmitting} aria-label="Fechar modal" className="flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-50">
            <X size={20} />
          </button>
        </header>

        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-6">
          <StudentForm key={student.id} student={student} onSubmit={handleUpdate} onCancel={onClose} isSubmitting={isSubmitting} submitLabel="Salvar alterações" />
        </div>
      </section>
    </div>
  );
}

interface StudentDeleteModalProps {
  open: boolean;
  student: Student | null;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
}

export function StudentDeleteModal({ open, student, onClose, onConfirm, isDeleting = false }: StudentDeleteModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const deleteStudent = useDeleteStudent();
  useEffect(() => {
    if (!open) {
      setIsVisible(false);
      return;
    }

    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !isDeleting) {
        onClose();
      }
    }

    document.addEventListener('keydown', handleEscape);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, isDeleting, onClose]);

  if (!open || !student) return null;

  function handleBackdropClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && !isDeleting) {
      onClose();
    }
  }
  function handleDelete(id: number) {
    deleteStudent.mutate(String(id));
    onClose()
  }

  return (
    <div onMouseDown={handleBackdropClick} className={`fixed inset-0 z-50 flex items-end justify-center bg-black/40 transition-opacity duration-300 sm:items-center sm:p-4 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="student-delete-title" className={`w-full max-w-md rounded-t-3xl border border-border bg-surface pb-30 p-6 shadow-2xl transition-transform duration-300 ease-out sm:rounded-3xl ${isVisible ? 'translate-y-0' : 'translate-y-full sm:translate-y-4'}`}>
        <div className="flex items-start justify-between">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
            <AlertTriangle size={24} />
          </div>

          <button type="button" onClick={onClose} disabled={isDeleting} aria-label="Fechar modal" className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted disabled:opacity-50">
            <X size={19} />
          </button>
        </div>

        <div className="mt-5">
          <h2 id="student-delete-title" className="text-lg font-semibold text-foreground">
            Excluir aluno?
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Tem certeza de que deseja excluir <strong className="font-semibold text-foreground">{student.name}</strong>? Essa ação não poderá ser desfeita.
          </p>
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={isDeleting} className="h-12 rounded-xl border border-border px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50">
            Cancelar
          </button>

          <button type="button" onClick={() => handleDelete(student.id)} disabled={isDeleting} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50">
            <Trash2 size={17} />
            {isDeleting ? 'Excluindo...' : 'Sim, excluir'}
          </button>
        </div>
      </section>
    </div>
  );
}
