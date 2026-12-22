import { ArrowLeft, CalendarDays, Edit, Phone, User, UsersRound } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStudent } from '@/features/students/services/student.queries';
import { EnrollmentList } from '@/features/enrollments/components/enrollmentsList';
import { useModalStore } from '@/stores/modal.store';
import { StudentUpdateModal } from '../components/studentModals';

export default function StudentDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const openModal = useModalStore((state) => state.openModal)
  const closeModal = useModalStore((state) => state.closeModal);
  const modal = useModalStore((state) => state.modal);
  
  const student = useStudent(id ?? '');

  if (student.isLoading) {
    return <div className="p-6 text-center text-muted-foreground">Carregando informações do aluno...</div>;
  }

  if (student.isError || !student.data) {
    return (
      <div className="flex flex-col items-center gap-3 p-6">
        <p className="text-muted-foreground">Não foi possível encontrar esse aluno.</p>

        <button onClick={() => navigate('/alunos')} className="text-primary hover:underline">
          Voltar para alunos
        </button>
      </div>
    );
  }

  const data = student.data;

  const initials = data.name
    .split(' ')
    .slice(0, 2)
    .map((name) => name[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex flex-col gap-6 p-4 pb-24 md:p-6 mb-40">
      {/* Cabeçalho */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/alunos')} className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface transition hover:bg-surface-hover">
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-xl font-semibold text-foreground">Detalhes do aluno</h1>

            <p className="text-sm text-muted-foreground">Informações e histórico do aluno</p>
          </div>
        </div>

        <button onClick={()=> openModal('EDIT_STUDENT')} className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover">
          <Edit size={17} />
          <span className="hidden sm:block">Editar aluno</span>
        </button>
      </header>

      {/* Perfil */}
      <section className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary-subtle text-2xl font-semibold text-primary">{initials}</div>

          <div className="flex flex-1 flex-col gap-2">
            <h2 className="text-xl font-semibold text-foreground">{data.name}</h2>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-subtle px-3 py-1 text-xs font-medium text-primary">Aluno cadastrado</span>
            </div>
          </div>
        </div>
      </section>

      {/* Informações pessoais */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Informações pessoais</h2>

          <p className="text-sm text-muted-foreground">Dados cadastrados do aluno</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InfoCard icon={<User size={19} />} label="Nome completo" value={data.name} />

          <InfoCard icon={<Phone size={19} />} label="Telefone" value={data.contact_number || 'Não informado'} />

          <InfoCard icon={<CalendarDays size={19} />} label="Data de nascimento" value={formatDate(data.date_birth)} />

          <InfoCard icon={<UsersRound size={19} />} label="Responsável" value={data.name_responsible || 'Não informado'} />
        </div>
      </section>

      {/* Turmas */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-base font-semibold text-foreground">Turmas e matrículas</h2>

          <p className="text-sm text-muted-foreground">Turmas em que este aluno está matriculado</p>
        </div>
        {data.enrollments && <EnrollmentList enrollments={data.enrollments}/>}
      </section>
      {modal === 'EDIT_STUDENT' && <StudentUpdateModal open={true} student={data} onClose={()=> closeModal()} onSubmit={()=> console.log()}/> }
    </div>
    
  );
}

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoCard({ icon, label, value }: InfoCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">{icon}</div>

      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>

        <p className="mt-1 break-words text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}

function formatDate(date: string | Date) {
  if (!date) return 'Não informado';

  const parsedDate = new Date(`${date}`.slice(0, 10) + 'T00:00:00');

  if (Number.isNaN(parsedDate.getTime())) return 'Não informado';

  return parsedDate.toLocaleDateString('pt-BR');
}
