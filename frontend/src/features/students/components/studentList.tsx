import type { Student } from '@/types/students';
import { StudentCard } from '@/components/ui/Card';
import { useModalStore } from '@/stores/modal.store';

interface StudentListProps {
  students: Student[];
  onViewDetails: (student: Student) => void
  emptyMessage?: string;
}

export function StudentList({ students, onViewDetails, emptyMessage = 'Nenhum aluno encontrado.' }: StudentListProps) {
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const modal = useModalStore((state) => state.modal);
  const modalData = useModalStore((state) => state.modalData);

  function handleEdit(student: Student) {
    openModal('EDIT_STUDENT', student);
  }

  function handleDelete(student: Student) {
    openModal('DELETE_STUDENT', student);
  }

  if (students.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-muted/30 px-4 text-center">
        <p className="text-sm font-medium text-foreground">{emptyMessage}</p>

        <p className="text-xs text-muted-foreground">Tente alterar os filtros ou a pesquisa.</p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} onViewDetails={onViewDetails} onEdit={() => handleEdit(student)} onDelete={() => handleDelete(student)} />
      ))}
    </div>
  );
}
