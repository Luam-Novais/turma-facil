export interface ClassGroup {
  id: number;
  name: string;
  teacher_id: number;
  monthly_price: Decimal;
  daysOfWeek: number[];
}
export interface ClassGroupDTO {
  id?: number;
  name: string;
  teacher_id: number;
  monthly_price: Decimal;
  daysOfWeek: number[];
}

export interface ClassGroup {
  id: number;
  name: string;
  teacher_id: number;
  monthly_price: string;
  daysOfWeek: number[];
}
