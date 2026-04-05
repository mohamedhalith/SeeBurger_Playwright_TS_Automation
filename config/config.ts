// Configuration file for test data and credentials
export interface Credentials {
  username: string;
  password: string;
}

export interface EmployeeData {
  title: string;
  firstName: string;
  lastName: string;
}

// Test credentials
export const credentials: Credentials = {
  username: 'Admin',
  password: 'admin123'
};

// Test data for employee creation
export const employeeTestData: EmployeeData[] = [
  { title: 'Mr', firstName: 'Rama', lastName: 'Raju' },
  { title: 'Ms', firstName: 'Priya', lastName: 'Singh' },
  { title: 'Dr', firstName: 'Rajesh', lastName: 'Kumar' },
  // Add more employee data as needed
];