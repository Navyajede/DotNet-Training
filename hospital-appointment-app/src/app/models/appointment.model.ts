export type AppointmentStatus = 'Confirmed' | 'Cancelled';
export type Gender = 'Female' | 'Male' | 'Other';
export interface Appointment {
 id:string; patientName:string; email:string; phone:string; age:number; gender:Gender;
 department:string; doctorName:string; appointmentDate:string; appointmentTime:string;
 reason:string; status:AppointmentStatus;
}
