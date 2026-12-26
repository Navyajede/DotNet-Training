import {Component,ElementRef,EventEmitter,Output,ViewChild} from '@angular/core';
import {FormsModule,NgForm} from '@angular/forms';
import {Appointment,Gender} from '../../models/appointment.model';
type NewAppointment=Omit<Appointment,'id'|'status'>;
@Component({selector:'app-appointment-form',standalone:true,imports:[FormsModule],templateUrl:'./appointment-form.html',styleUrl:'./appointment-form.css'})
export class AppointmentForm {
 @Output() appointmentBooked=new EventEmitter<NewAppointment>();
 @ViewChild('patientNameInput') patientNameInput?:ElementRef<HTMLInputElement>;
 departments=['General Medicine','Cardiology','Dermatology','Orthopedics','Neurology'];
 doctorsByDepartment:Record<string,string[]>={
  'General Medicine':['Dr. Ananya Rao','Dr. Kiran Kumar'],Cardiology:['Dr. Meera Shah','Dr. Arjun Reddy'],
  Dermatology:['Dr. Sneha Iyer','Dr. Varun Das'],Orthopedics:['Dr. Rahul Menon','Dr. Priya Nair'],
  Neurology:['Dr. Neha Kapoor','Dr. Vikram Rao']
 };
 today=this.getToday(); termsAccepted=false;
 patient:NewAppointment=this.emptyPatient();
 get availableDoctors():string[]{return this.doctorsByDepartment[this.patient.department]??[];}
 onDepartmentChange():void{this.patient.doctorName='';}
 submitAppointment(form:NgForm):void{
  if(form.invalid){form.control.markAllAsTouched();return;}
  this.appointmentBooked.emit({...this.patient});
  this.resetAppointmentForm(form);
 }
 resetAppointmentForm(form?:NgForm):void{
  this.patient=this.emptyPatient();this.termsAccepted=false;
  form?.resetForm({...this.patient,terms:false});
 }
 focusPatientName():void{this.patientNameInput?.nativeElement.focus();}
 private emptyPatient():NewAppointment{return {patientName:'',email:'',phone:'',age:0,gender:'' as Gender,department:'',doctorName:'',appointmentDate:'',appointmentTime:'',reason:''};}
 private getToday():string{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
}
