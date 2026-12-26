import {Component,EventEmitter,Input,Output} from '@angular/core';
import {NgClass} from '@angular/common';
import {Appointment} from '../../models/appointment.model';
@Component({selector:'app-appointment-card',standalone:true,imports:[NgClass],templateUrl:'./appointment-card.html',styleUrl:'./appointment-card.css'})
export class AppointmentCard {
 @Input({required:true}) appointment!:Appointment;
 @Output() cancel=new EventEmitter<string>();
 cancelAppointment():void{this.cancel.emit(this.appointment.id);}
}
