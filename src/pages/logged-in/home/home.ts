import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
//Services
import { StatisticService } from '../../../providers/logged-in/statistic.service';
import { JobListPage } from '../job/jobs/list/list';
import { StudentListPage } from '../student/list/list';
import { AgentListPage } from '../agent/agent-list/agent-list';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {

  public statistics: any;

  constructor(
    public statisticService: StatisticService,
    public navCtrl: NavController
  ) {
  }

  ionViewWillEnter() {
    this.loadData();
  }

  /**
   * Load Statistic data 
   */
  loadData() {
    this.statisticService.list().subscribe(result => {
      this.statistics = result;
    });
  }

  showActiveJob() {
    //this.navCtrl.push(JobListPage)
  }

  showClosedJob() {

  }

  showDraftJob() {

  }

  showEmployer() {
    
  }

  showAgents() {
    this.navCtrl.push(AgentListPage);
  }

  showStudents() {
    this.navCtrl.push(StudentListPage);
  }
}
