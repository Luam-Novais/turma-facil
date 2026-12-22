import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { studentServices } from './student.services';
import type { Student, StudentDTO } from '@/types/students';

export function useStudents() {
  return useQuery({
    queryKey: ['students'],
    queryFn: studentServices.get.findAll,
  });
}
export function useStudent(id: string){
  return useQuery ({
    queryKey : ['student', id],
    queryFn: ()=> studentServices.get.findById(id)
  })
}


export function useStudentsStatus() {
  return useQuery({
    queryKey: ['students'],
    queryFn: studentServices.get.statusStudents,
  });
}
export function useSearchStudents(value: string) {
  return useQuery({
    queryKey: ['students', 'search', value],
    queryFn: () => studentServices.get.findBySearch(value),
    enabled: value.trim().length > 0,
  });
}
export function useCreateStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: StudentDTO) => studentServices.create(data),
    mutationKey: ['students'],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['students'],
      });
      alert(`Aluno criado com sucesso.`);
    },
    onError: () => {
      alert(`Falha ao criar aluno.`);
    },
  });
}
interface UpdateStudentDTO {
  student_id: string;
  data: StudentDTO;
}
export function useUpdateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ student_id, data }: UpdateStudentDTO) => studentServices.update(student_id, data),
    mutationKey: ['students'],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['students'],
      });
      alert(`Aluno editado com sucesso.`);
    },
    onError: () => {
      alert(`Falha ao editar aluno.`);
    },
  });
}
export function useDeleteStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (student_id: string) => studentServices.delete(student_id),
    mutationKey: ['students'],
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['students'],
      });
      alert(`Aluno excluído com sucesso.`);
    },
    onError: () => {
      alert(`Falha ao excluir aluno.`);
    },
  });
}
