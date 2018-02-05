import { Component } from '@angular/core';
import { NavParams, NavController } from 'ionic-angular';
// Pages
import { AgentViewPage } from '../../agent/agent-view/agent-view';
import { StudentViewPage } from '../../student/view/view';
// Models
import { StudentReported } from '../../../../models/student.reported';
import { Student } from '../../../../models/student';
import { Agent } from '../../../../models/agent';

@Component({
  selector: 'page-student-reported-view',
  templateUrl: 'student-reported-view.html'
})
export class StudentReportedViewPage {

    public model: StudentReported;

    constructor(
        public navCtrl: NavController,
        public navParams: NavParams
    ) {
        this.model = this.navParams.get('model');
    }

    /**
     * Open student page 
     * @param student 
     */
    openStudentPage(student: Student) {
        this.navCtrl.push(StudentViewPage, { model: student });
    }

    /**
     * Open agent page 
     * @param agent 
     */
    openAgentPage(agent: Agent) {
        this.navCtrl.push(AgentViewPage, { model: agent });
    }
}