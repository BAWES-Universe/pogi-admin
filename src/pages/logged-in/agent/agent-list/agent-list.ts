import { Component } from '@angular/core';
import { NavController, LoadingController } from 'ionic-angular';
// Pages
import { AgentViewPage } from '../agent-view/agent-view';
// Providers
import { AgentService } from '../../../../providers/logged-in/agent.service';
// Models
import { Agent } from '../../../../models/agent';

@Component({
  selector: 'page-agent-list',
  templateUrl: 'agent-list.html'
})
export class AgentListPage {

  public currentPage = 1;

  public agents: Agent[];

  constructor(
    public navCtrl: NavController,
    public agentService: AgentService,
    private _loadingCtrl: LoadingController,
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {
    // Load list of agent
    let loader = this._loadingCtrl.create();
    loader.present();
    this.agentService.list(page).subscribe(response => {
      this.currentPage = page;
      this.agents = response;
    },
    error => {},
    () => {loader.dismiss();}
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    this.currentPage++;

    this.agentService.list(this.currentPage).subscribe(response => {      
      for(let agent of response) {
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
