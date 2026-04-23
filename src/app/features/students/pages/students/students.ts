import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Student } from '../../../../shared/models/student';
import { StudentService } from '../../../../core/services/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './students.html'
})
export class Students implements OnInit {

  students: Student[] = [];

  page = 0;
  totalPages = 0;


  form!: FormGroup;

  constructor(
    private studentService: StudentService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadStudents();
  }

  initForm() {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });
  }

  loadStudents() {
    this.studentService.getStudents(this.page, 5).subscribe({
      next: (res) => {
        this.students = res.content;
        this.totalPages = res.totalPages;
      }
    });
  }


  createStudent() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const today = new Date();
    const expiration = new Date();
    expiration.setMonth(expiration.getMonth() + 1);

    const data = {
      ...this.form.value,
      registrationDate: today.toISOString().split('T')[0],
      expirationDate: expiration.toISOString().split('T')[0]
    };

    this.studentService.createStudent(data).subscribe({
      next: () => {
        alert('Estudiante creado correctamente');

        this.form.reset();
        this.loadStudents();
      },
      error: (err) => {
        console.error(err);
        alert('Error al crear estudiante');
      }
    });

  }
  nextPage() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadStudents();
    }
  }
  prevPage() {
    if (this.page > 0) {
      this.page--;
      this.loadStudents();
    }
  }
}