import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
@Component({selector:'app-home',standalone:true,imports:[RouterLink],templateUrl:'./home.html',styleUrl:'./home.css'})
export class Home {
 hospitalName='CarePoint Hospital'; tagline='Compassionate care. Better health. Brighter lives.';
 hospitalImageUrl='https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85';
 specialties=[{name:'General Medicine',icon:'🩺'},{name:'Cardiology',icon:'❤️'},{name:'Dermatology',icon:'✨'},{name:'Orthopedics',icon:'🦴'},{name:'Neurology',icon:'🧠'}];
}
