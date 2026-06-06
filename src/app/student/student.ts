import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {

  name = '';
  email = '';
  course = '';
  mobile = '';

  students: any[] = [];

  addStudent() {
    this.students.push({
      name: this.name,
      email: this.email,
      course: this.course,
      mobile: this.mobile
    });

    this.name = '';
    this.email = '';
    this.course = '';
    this.mobile = '';
  }
}