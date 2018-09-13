import { Component } from '@angular/core';
import {IonicPage, NavController} from 'ionic-angular';
// Providers
import { AgentService } from '../../../../providers/logged-in/agent.service';
// Models
import { Agent } from '../../../../models/agent';

@IonicPage({
    name: 'agent-list',
    segment: 'agent-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-agent-list',
  templateUrl: 'agent-list.html'
})
export class AgentListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading : boolean = false;
  public agents: Agent[];

  public filterParams = {
    name: null,
    contact_no: null,
    email: null
  };

  constructor(
    public navCtrl: NavController,
    public agentService: AgentService
  ) {}

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {

    this.agents = [];

    // Load list of agent
    this.loading = true;
    this.agentService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.agents = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null,
      contact_no: null,
      email: null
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

    if(this.filterParams.contact_no)
      url += '&contact_no=' + this.filterParams.contact_no;    
      
    if(this.filterParams.email)
      url += '&email=' + this.filterParams.email;    

    return url;
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if (this.currentPage == this.totalPage) {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.agentService.list(this.currentPage, this.urlParams()).subscribe(response => {      
      for(let agent of response.json()) {
        this.agents.push(agent);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('agent-view', {
      'model': model,
      'agent_uuid': model.agent_uuid
    });
  }
}
