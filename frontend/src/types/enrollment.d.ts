import { StudentDTO } from './student';
import { ClassGroup } from './classGroup';
export interface Enrollment {
  id: number;
  start_date: string | Date;
  status: StatusEnrollment;
  student_id: number;
  class_id: number;
  monthly_fee: MonthlyFee[];
}

export interface EnrollmentAndClass {
  id: number;
  start_date: string | Date;
  status: StatusEnrollment;
  student_id: number;
  class_id: number;
  monthly_fee: MonthlyFee[];

}

export interface EnrollmentDetails {
  id: number;
  start_date: string | Date;
  status: StatusEnrollment;
  student_id: number;
  class_id: number;
  class: ClassGroup;
}
 

export interface EnrollmentAndSudentDTO {
  student_data: StudentDTO;
  start_date: string | Date;
  status: StatusEnrollment;
  class_id: number;
}
export interface EnrollmentDTO {
  start_date: string | Date;
  status: StatusEnrollment;
  student_id: number;
  class_id: number;
}

export type StatusEnrollment = 'ACTIVE' | 'INACTIVE' | 'CANCELED';

export type CreateEnrollmentDTO = EnrollmentDTO | EnrollmentAndSudentDTO;
