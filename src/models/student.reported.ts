import { Student } from "./student";
import { Agent } from "./agent";

export class StudentReported {
    student_reported_uuid: number;
    student_uuid: number;
    agent_uuid: number;
    note: string;
    ip_address: string;
    student_reported_at: string;
    student: Student;
    agent: Agent;
}