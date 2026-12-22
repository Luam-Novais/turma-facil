import { useQuery } from '@tanstack/react-query';
import { enrollmentsService } from './enrollments.services';
export function useEnrollments() {
  return useQuery({
    queryKey: ['ernrollments'],
    queryFn: enrollmentsService.get.findAll,
  });
}
export function useStatusEnrollments(status: string) {
  return useQuery({
    queryKey: ['ernrollments'],
    queryFn: () => enrollmentsService.get.findByStatus(status),
  });
}
