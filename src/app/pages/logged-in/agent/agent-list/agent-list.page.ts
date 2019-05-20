import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Agent } from 'src/app/models/agent';
//services
import { AgentService } from 'src/app/services/logged-in/agent.service';


@Component({
  selector: 'page-agent-list',
  templateUrl: './agent-list.page.html',
  styleUrls: ['./agent-list.page.scss'],
})
@PreLoad('AgentViewPage')
export class AgentListPage implements OnInit {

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
    public router: Router,
    public agentService: AgentService
  ) { }

  ngOnInit() {
  }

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
    () => {
      this.loading = false;
    });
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
      url += '&name=' + encodeURIComponent(this.filterParams.name);    

    if(this.filterParams.contact_no)
      url += '&contact_no=' + encodeURIComponent(this.filterParams.contact_no);    
      
    if(this.filterParams.email)
      url += '&email=' + encodeURIComponent(this.filterParams.email);    

    return url;
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }
    
    this.currentPage++;

    this.agentService.list(this.currentPage, this.urlParams()).subscribe(response => {      
      for(let agent of response.json()) {
        this.agents.push(agent);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    this.router.navigate(['agent-view', model.agent_uuid]);
  }
}

