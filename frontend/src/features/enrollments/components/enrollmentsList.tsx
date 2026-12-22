import { CalendarDays, Clock, GraduationCap, Wallet } from 'lucide-react';

import type { EnrollmentDetails } from '@/types/enrollment';

interface EnrollmentListProps {
  enrollments: EnrollmentDetails[];
}

const weekDays = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

export function EnrollmentList({ enrollments }: EnrollmentListProps) {
  if (enrollments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <GraduationCap size={24} />
        </div>

        <div>
          <p className="font-medium text-foreground">Nenhuma matrícula encontrada</p>

          <p className="mt-1 text-sm text-muted-foreground">Este aluno ainda não possui matrículas cadastradas.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {enrollments.map((enrollment) => (
        <EnrollmentCard key={enrollment.id} enrollment={enrollment} />
      ))}
    </div>
  );
}

interface EnrollmentCardProps {
  enrollment: EnrollmentDetails;
}

function EnrollmentCard({ enrollment }: EnrollmentCardProps) {
  const statusConfig = {
    ACTIVE: {
      label: 'Ativa',
      className: 'bg-green-500/10 text-green-600',
    },
    INACTIVE: {
      label: 'Inativa',
      className: 'bg-gray-500/10 text-gray-500',
    },
    CANCELED: {
      label: 'Cancelada',
      className: 'bg-red-500/10 text-red-600',
    },
  };

  const status = statusConfig[enrollment.status];

  const days = enrollment.class.daysOfWeek.map((day) => weekDays[day]).join(', ');

  return (
    <article className="rounded-2xl border border-border bg-surface p-4 transition hover:border-primary/40">
      <div className="flex flex-col gap-4">
        {/* Cabeçalho */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
              <GraduationCap size={21} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-semibold text-foreground">{enrollment.class.name}</h3>

              <p className="text-xs text-muted-foreground">Matrícula #{enrollment.id}</p>
            </div>
          </div>

          <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${status.className}`}>{status.label}</span>
        </div>

        {/* Informações da matrícula */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InfoItem icon={<CalendarDays size={17} />} label="Dias das aulas" value={days || 'Não informado'} />

          <InfoItem icon={<Clock size={17} />} label="Início da matrícula" value={formatDate(enrollment.start_date)} />

          <InfoItem icon={<Wallet size={17} />} label="Mensalidade" value={formatCurrency(enrollment.class.monthly_price)} />
        </div>
      </div>
    </article>
  );
}

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoItem({ icon, label, value }: InfoItemProps) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>

        <p className="break-words text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function formatDate(date: string | Date) {
  const parsedDate = new Date(`${date}`.slice(0, 10) + 'T00:00:00');

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Não informado';
  }

  return parsedDate.toLocaleDateString('pt-BR');
}

function formatCurrency(value: string) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
