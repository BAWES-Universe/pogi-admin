import { Student } from "./student";
import { Agent } from "./agent";

export class StudentReported {
    student_reported_uuid: string;
    student_uuid: string;
    agent_uuid: string;
    note: string;
    ip_address: string;
    student_reported_at: string;
    student: Student;
    agent: Agent;
}