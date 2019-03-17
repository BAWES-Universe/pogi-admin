import { Component } from '@angular/core';
import { Router } from '@angular/router';
//services 
import { StatisticService } from 'src/app/services/logged-in/statistic.service';


declare var jQuery: any;

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  public statistics: any;

  constructor(
    public router: Router,
    public statisticService: StatisticService
  ) {
  }
  
  ionViewDidEnter() {
    //jQuery(document).ready(function(){

      this.statisticService.map().subscribe(json => { 

        let data = [];
              
        for(let i in json) {
          data[i] = json[i]['total'];
        }
            
        jQuery('#world-map').off('click').vectorMap({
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
          onRegionClick: function(event, label, code) {
            var regionClickEvent = jQuery.Event("regionClick.jqvmap");
            event.stopPropagation();
          }, 
          onLabelShow: function(event, label, code) {
            if (json[code]) {
              label.html('<strong>' + label.text() + '</strong><br />' + 'Total location search ' + json[code]['total']);
            }
          }
        });			
      });
    //});
  }

  ngOnInit() {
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
    this.router.navigate(['job-list', { 'job_status': 1 }]);
  }

  /**
   * Load job list page to list closed jobs  
   */
  showClosedJob() {
    this.router.navigate(['job-list', { 'job_status': 2 }]);
  }

  /**
   * Load job list page to list draft jobs  
   */
  showDraftJob() {
    this.router.navigate(['job-list', { 'job_status': 0 }]);
  }

  /**
   * Load Employer list page
   */
  showEmployer() {
    this.router.navigate(['employer-list']);
  }

  /**
   * Load Agent list page
   */
  showAgents() {
    this.router.navigate(['agent-list']);
  }

  /**
   * Load Candidate list page 
   */
  showCandidates() {
    this.router.navigate(['candidate-list']);
  }

  /**
   * Show most searched page 
   */
  showMostSearched() {
    this.router.navigate(['city-popular']);
  }
}
