import { Component } from '@angular/core';
import {IonicPage, NavController } from 'ionic-angular';
//Services
import { StatisticService } from '../../../providers/logged-in/statistic.service';
@IonicPage({
    name: 'home',
    segment: 'home',
    defaultHistory: [],
    priority: 'high'
})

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
    this.navCtrl.push('job-list', { 'job_status': 1 })
  }

  /**
   * Load job list page to list closed jobs  
   */
  showClosedJob() {
    this.navCtrl.push('job-list', { 'job_status': 2 })
  }

  /**
   * Load job list page to list draft jobs  
   */
  showDraftJob() {
    this.navCtrl.push('job-list', { 'job_status': 0 })
  }

  /**
   * Load Employer list page
   */
  showEmployer() {
    this.navCtrl.push('employer-list');
  }

  /**
   * Load Agent list page
   */
  showAgents() {
    this.navCtrl.push('agent-list');
  }

  /**
   * Load Candidate list page 
   */
  showCandidates() {
    this.navCtrl.push('candidate-list');
  }
}
