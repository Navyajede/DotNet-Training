import {Component,ViewChild} from '@angular/core';
import {Appointment} from '../../models/appointment.model';
import {AppointmentForm} from '../appointment-form/appointment-form';
import {AppointmentList} from '../appointment-list/appointment-list';
import {AppointmentSummary} from '../appointment-summary/appointment-summary';
@Component({selector:'app-appointments',standalone:true,imports:[AppointmentForm,AppointmentList,AppointmentSummary],templateUrl:'./appointments.html',styleUrl:'./appointments.css'})
export class Appointments {
 @ViewChild(AppointmentForm) appointmentFormComponent?:AppointmentForm;
 appointments:Appointment[]=[];
 addAppointment(data:Omit<Appointment,'id'|'status'>):void{
  const appointment:Appointment={...data,id:`APT-${Date.now().toString().slice(-8)}`,status:'Confirmed'};
  this.appointments=[appointment,...this.appointments];
 }
 cancelAppointment(id:string):void{this.appointments=this.appointments.map(a=>a.id===id?{...a,status:'Cancelled'}:a);}
 clearAppointmentForm():void{this.appointmentFormComponent?.resetAppointmentForm();}
 focusPatientName():void{this.appointmentFormComponent?.focusPatientName();}
}
