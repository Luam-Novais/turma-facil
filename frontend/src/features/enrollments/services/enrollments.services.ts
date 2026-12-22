import { apiFetch } from '@/api/api';
import type { EnrollmentAndSudentDTO } from '@/types/enrollment';

export const enrollmentsService = {
  get: {
    findAll: async () => {
      return await apiFetch<EnrollmentAndSudentDTO[]>(`enrollments`, {});
    },
    findByStatus: async (status: string) => {
      const e = await apiFetch<EnrollmentAndSudentDTO[]>(`enrollments?filter=${status}`, {});
      console.log(e);
      return e;
    },
  },
};
