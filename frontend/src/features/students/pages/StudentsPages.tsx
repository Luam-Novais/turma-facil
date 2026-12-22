import { useState, useCallback } from 'react';
import Title from '@/components/ui/Title';
import { Button } from '@/components/ui/Button';
import { Card, Container } from '@/components/layout/Container';
import { UserRoundPlus, UserRoundGroup } from 'lucide-react';
import { StudentSearchInput } from '@/components/ui/Input';
import { StudentList } from '../components/studentList';
import type { Student, StudentDTO } from '@/types/students';
import { StudendtCreateModal, StudentDeleteModal, StudentUpdateModal } from '../components/studentModals';
import { useCreateStudent, useDeleteStudent, useStudents, useStudentsStatus, useSearchStudents } from '../services/student.queries';
import { Loading } from '@/components/ui/Loading';
import { useEnrollments, useStatusEnrollments } from '@/features/enrollments/services/enrollments.queries';
import { useModalStore } from '@/stores/modal.store';

const StudentsPages = () => {
  const students = useStudents();
  const [search, setSearch] = useState<string | null> (null)
  const studentsSearch = useSearchStudents(search ?? ``)
  const enrollments = useEnrollments();
  const status = enrollments.data?.reduce(
    (acc, e) => {
      if (e.status === 'ACTIVE') acc[0]++;
      else if (e.status === 'INACTIVE') acc[1]++;

      return acc;
    },
    [0, 0],
  );


  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const modal = useModalStore((state) => state.modal);
  const modalData = useModalStore((state) => state.modalData);

  function handleCreate() {
    openModal('CREATE_STUDENT');
  }
  function handleSearch(value: string) {
    setSearch(value)
  }
  function cleanSearch (){
    setSearch(null)
  }
  return (
    <Container className="grid gap-3 mb-30">
      <Title>Alunos</Title>
      <p className="page-description">Visualize, busque e gerencie todos os alunos matriculados no estúdio.</p>
      <Button className="w-full" leftIcon={<UserRoundPlus size={18} />} onClick={() => handleCreate()}>
        Adicionar aluno
      </Button>
      {students.data && (
        <section className="grid grid-cols-3 gap-3 w-full">
          <Card className=" flex flex-col justify-center">
            <div className="flex items-center justify-between">
              <h4>Total </h4>
              <UserRoundGroup size={16} />
            </div>
            <div className="text-xl font-semibold text-center">{students.data?.length}</div>
          </Card>
          {enrollments.data && (
            <>
              <Card className="flex flex-col items-center justify-center">
                <h4>Ativos </h4>
                <div className="text-xl font-semibold">{status ? status[0] : 0}</div>
              </Card>
              <Card className="flex flex-col items-center justify-center">
                <h4>Inativos </h4>
                <div className="text-xl font-semibold">{status ? status[1] : 0}</div>
              </Card>
            </>
          )}
        </section>
      )}
      <section className=" grid gap-3">
        <StudentSearchInput onSearch={handleSearch} cleanStudents={cleanSearch} />
      </section>
      <section>
        {studentsSearch.data && <StudentList students={studentsSearch.data} onViewDetails={() => console.log(`oi`)} />}
        {students.isLoading && <Loading />}
        {students.isError && <p>Erro inesperado ao buscar alunos.</p>}
        {!studentsSearch.data && students.data && <StudentList students={students.data} onViewDetails={() => console.log(`oi`)}/>}
      </section>
      {modal === 'CREATE_STUDENT' && (
        <StudendtCreateModal
          open={true}
          onClose={closeModal}
          onSubmit={(data: StudentDTO) => {
            console.log(data);
          }}
        />
      )}

      {modal === 'EDIT_STUDENT' && modalData && (
        <StudentUpdateModal
          open={true}
          student={modalData}
          onClose={closeModal}
          onSubmit={(data: StudentDTO) => {
            console.log('Atualizar aluno:', modalData.id, data);
          }}
        />
      )}
      {modal === 'DELETE_STUDENT' && modalData && (
        <StudentDeleteModal
          open={true}
          student={modalData}
          onClose={closeModal}
          onConfirm={() => {
            console.log('Excluir aluno:', modalData.id);
          }}
        />
      )}

    </Container>
  );
};

export default StudentsPages;
