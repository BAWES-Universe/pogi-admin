import { Component } from '@angular/core';
import {IonicPage, NavController} from 'ionic-angular';
// Providers
import { EmployerService } from '../../../../providers/logged-in/employer.service';
// Models
import { Employer } from '../../../../models/employer';

@IonicPage({
    name: 'employer-list',
    segment: 'employer-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-employer-list',
  templateUrl: 'list.html'
})
export class EmployerListPage {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading: boolean = false;

  public filterParams = {
    name: null
  };

  public employers: Employer[];

  constructor(
    public navCtrl: NavController,
    public employerService: EmployerService
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null
    };
    this.loadData(1);    
  }
  
  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';
    
    if(this.filterParams.name)
      url += '&name=' + this.filterParams.name;    

    return url;
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {

    this.employers = [];
 
    // Load list of agent
    this.loading = true;
    this.employerService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.totalEmployers = response.headers.get('X-Pagination-Total-Count');
      this.employers = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.employerService.list(this.currentPage).subscribe(response => {      
      for(let employer of response.json()) {
        this.employers.push(employer);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.navCtrl.push('employer-view', {
      'model': model,
      'employer_uuid': model.employer_uuid
    });
  }

  /**
   * open agent detail page 
   * @param agent 
   */
  openAgentDetail(agent) {
    this.navCtrl.push('agent-view', {
      'agent_uuid': agent.agent_uuid
    });
  }
}
