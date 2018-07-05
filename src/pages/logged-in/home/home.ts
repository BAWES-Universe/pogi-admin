import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
//Services
import { StatisticService } from '../../../providers/logged-in/statistic.service';
//Pages
import { JobListPage } from '../job/jobs/list/list';
import { CandidateListPage } from '../candidate/list/list';
import { AgentListPage } from '../agent/agent-list/agent-list';
import { EmployerListPage } from '../employer/list/list';
import { CityPopularPage } from '../city/city-popular/city-popular';

declare var jQuery: any;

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
  
  ngAfterViewInit(){
    //jQuery(document).ready(function(){

      this.statisticService.map().subscribe(json => { 

        let data = [];
              
        for(let i in json) {
          data[i] = json[i]['total'];
        }
            
        jQuery('#world-map').vectorMap({
          map: 'world_en',
          backgroundColor: '#FFFFFF',
          borderColor: '#FFFFFF',
          color: '#9FD5F1',
          hoverOpacity: 0.7,
          selectedColor: '#666666',
          enableZoom: true,
          showTooltip: true,
          values: data,
          normalizeFunction: 'polynomial',
          onLabelShow: function(event, label, code) {
            if (json[code]) {
              label.html('<strong>' + label.text() + '</strong><br />' + 'Total ' + json[code]['total']);
            }
          }
        });			
      });
    //});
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

  /**
   * Show most searched page 
   */
  showMostSearched() {
    this.navCtrl.push(CityPopularPage);
  }
}
