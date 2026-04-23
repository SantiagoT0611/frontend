import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Student } from '../../shared/models/student';
import { PageResponse } from '../../shared/models/page-response';
import { StudentRequest } from '../../shared/models/student-request';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private API = `${environment.apiUrl}/students`;

  constructor(private http: HttpClient) { }

  getStudents(page: number = 0, size: number = 5) {
    return this.http.get<any>(
      `${this.API}?page=${page}&size=${size}`
    );
  }
  createStudent(data: StudentRequest) {
  return this.http.post(`${this.API}`, data);
}

}