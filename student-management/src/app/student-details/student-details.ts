import { Component } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { Student } from '../models/student';

import { students } from '../models/student-data';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {

  student?: Student;

  constructor(private route: ActivatedRoute) {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.student = students.find(s => s.id === id);

  }

}
