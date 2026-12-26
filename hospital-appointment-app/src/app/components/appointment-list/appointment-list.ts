import {Component,EventEmitter,Input,Output} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Appointment} from '../../models/appointment.model';
import {AppointmentCard} from '../appointment-card/appointment-card';
@Component({selector:'app-appointment-list',standalone:true,imports:[FormsModule,AppointmentCard],templateUrl:'./appointment-list.html',styleUrl:'./appointment-list.css'})
export class AppointmentList {
 @Input() appointments:Appointment[]=[];
 @Output() cancelAppointment=new EventEmitter<string>();
 searchText='';selectedDepartment='';
 get departments():string[]{return [...new Set(this.appointments.map(a=>a.department))].sort();}
 get filteredAppointments():Appointment[]{const q=this.searchText.trim().toLowerCase();return this.appointments.filter(a=>a.patientName.toLowerCase().includes(q)&&(!this.selectedDepartment||a.department===this.selectedDepartment));}
 forwardCancellation(id:string):void{this.cancelAppointment.emit(id);}
}
