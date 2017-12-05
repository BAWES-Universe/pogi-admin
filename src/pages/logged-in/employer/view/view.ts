import { Component } from '@angular/core';
import { NavController, NavParams} from 'ionic-angular';

// Models
import { Employer } from '../../../../models/employer';
import { AgentViewPage } from '../../agent/agent-view/agent-view';

@Component({
  selector: 'page-employer-view',
  templateUrl: 'view.html'
})
export class EmployerViewPage {
  
  public employer: Employer;

  constructor(
    params: NavParams,
    public navCtrl: NavController
  ) {
    this.employer = params.get('model');
  }
  
  /**
   * Employer selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(AgentViewPage, {
     'model': model
    });
  }
}
