import { apiFetch } from '@/api/api';
import type { EnrollmentAndClass } from '@/types/enrollment';
import type { Student, StudentDetails, StudentDTO } from '@/types/students';
export const studentServices = {
  get: {
    findAll: async () => {
      const students = await apiFetch<Student[]>('students', {});
      return students;
    },
    findBySearch: async (value: string) => {
      const students = await apiFetch<Student[]>(`students/search?value=${encodeURIComponent(value)}`, {});
      return students;
    },
    findById: async (id: string) => {
      try {
        const student = await apiFetch<StudentDetails>(`students/${id}`, {});
        console.log(student);
        return student;
      } catch (error) {
        throw error;
      }
    },
    findStudentEnrollments: async (id: string) => {
      const enrollments = await apiFetch<EnrollmentAndClass[]>(`enrollments/student/${id}`, {});
      return enrollments;
    },
    statusStudents: async () => {
      const enrollments = await apiFetch<Student[]>('enrollments', {});
      return enrollments;
    },
  },
  create: async (data: StudentDTO) => {
    try {
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      };
      const createdStudent = await apiFetch<StudentDTO>('students', options);
      return createdStudent;
    } catch (error) {
      throw error;
    }
  },

  update: async (id: string, data: StudentDTO) => {
    try {
      const options = {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      };
      const updated = await apiFetch<Student>(`students/${id}`, options);
    } catch (error: any) {
      console.log(error.message);
      throw error;
    }
  },
  delete: async (id: string) => {
    try {
      const options = {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      };
      const student = await apiFetch<Student>(`students/${id}`, options);
    } catch (error) {
      throw error;
    }
  },
};
