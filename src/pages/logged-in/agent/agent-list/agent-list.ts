import { Component } from '@angular/core';
import { NavController, LoadingController } from 'ionic-angular';
// Pages
import { AgentViewPage } from '../agent-view/agent-view';
// Providers
import { AgentService } from '../../../../providers/logged-in/agent.service';
// Models
import { Agent } from '../../../../models/agent';
import { LoadingModalComponent } from '../../../../components/loading-modal/loading-modal';

@Component({
  selector: 'page-agent-list',
  templateUrl: 'agent-list.html'
})
export class AgentListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading : boolean = false;
  public agents: Agent[];
  public type = 'type-1';

  constructor(
    public navCtrl: NavController,
    public agentService: AgentService,
    private _loadingCtrl: LoadingController,
  ) {
    
  }

  ionViewDidLoad() {

  }
  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {
    // Load list of agent
    this.loading = true;
    this.agentService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.agents = response.json();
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

    this.agentService.list(this.currentPage).subscribe(response => {      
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
    this.navCtrl.push(AgentViewPage, {
      'model': model
    });
  }
}
