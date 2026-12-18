import { Component } from '@angular/core';

import { StudentCard } from '../student-card/student-card';

import { Student } from '../models/student';

import { students } from '../models/student-data';

@Component({
  selector: 'app-students',
  imports: [StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  allStudents: Student[] = students;

}
