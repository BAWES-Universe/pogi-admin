import { Component } from '@angular/core';
import { NavParams, NavController } from 'ionic-angular';
// Pages
import { StudentViewPage } from '../../student/view/view';
import { JobViewPage } from '../../job/jobs/view/view';
// Models
import { JobReported } from '../../../../models/job.reported';
import { Job } from '../../../../models/job';
import { Student } from '../../../../models/student';

@Component({
  selector: 'page-job-reported-view',
  templateUrl: 'job-reported-view.html'
})
export class JobReportedViewPage {

    public model: JobReported;

    constructor(
        public navCtrl: NavController,
        public navParams: NavParams
    ) {
        this.model = this.navParams.get('model');
    }

    /**
     * Open job page 
     * @param student 
     */
    openJobPage(job: Job) {
        this.navCtrl.push(JobViewPage, { model: job });
    }

    /**
     * Open student page 
     * @param student 
     */
    openStudentPage(student: Student) {
        this.navCtrl.push(StudentViewPage, { model: student });
    }
}