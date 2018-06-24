import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
//Services
import { StatisticService } from '../../../providers/logged-in/statistic.service';
import { JobListPage } from '../job/jobs/list/list';
import { CandidateListPage } from '../candidate/list/list';
import { AgentListPage } from '../agent/agent-list/agent-list';
import { EmployerListPage } from '../employer/list/list';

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

  /**
   * Load job list page to list active jobs 
   */
  showActiveJob() {
    this.navCtrl.push(JobListPage, { 'job_status': 1 })
  }

  /**
   * Load job list page to list closed jobs  
   */
  showClosedJob() {
    this.navCtrl.push(JobListPage, { 'job_status': 2 })
  }

  /**
   * Load job list page to list draft jobs  
   */
  showDraftJob() {
    this.navCtrl.push(JobListPage, { 'job_status': 0 })
  }

  /**
   * Load Employer list page
   */
  showEmployer() {
    this.navCtrl.push(EmployerListPage);
  }

  /**
   * Load Agent list page
   */
  showAgents() {
    this.navCtrl.push(AgentListPage);
  }

  /**
   * Load Candidate list page 
   */
  showCandidates() {
    this.navCtrl.push(CandidateListPage);
  }
}
