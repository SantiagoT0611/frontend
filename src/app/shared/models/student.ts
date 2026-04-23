export interface Student {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  registrationDate: string;
  expirationDate: string;
  status: 'ACTIVE' | 'INACTIVE';
}
