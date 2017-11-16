import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Agent } from '../../../../models/agent';

@Component({
  selector: 'page-agent-view',
  templateUrl: 'agent-view.html'
})
export class AgentViewPage {
  
  public agent: Agent;

  constructor(
    params: NavParams
  ) {
    this.agent = params.get('model');
  }
  
  /**
   * Employer selected
   */
  rowSelected(model){
    // Load Detail Page
    //this.navCtrl.push(AgentViewPage, {
    //  'model': model
    //});
  }
}
