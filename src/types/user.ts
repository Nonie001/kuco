export type User = {
  name: string;
  email: string;
  role: "student" | "owner" | "admin";
};

export type Enrollment = {
  id: string;
  student: string;
  course: string;
  date: string;
  amount: string;
};
