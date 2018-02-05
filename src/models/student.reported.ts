import { Student } from "./student";
import { Agent } from "./agent";

export class StudentReported {
    student_reported_id: number;
    student_id: number;
    agent_id: number;
    note: string;
    ip_address: string;
    student_reported_at: string;
    student: Student;
    agent: Agent;
}