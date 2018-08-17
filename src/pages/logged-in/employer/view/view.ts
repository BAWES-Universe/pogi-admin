import { Component } from '@angular/core';
import { IonicPage, NavController, NavParams } from 'ionic-angular';
// Models
import { Employer } from '../../../../models/employer';
// Services 
import { EmployerService } from '../../../../providers/logged-in/employer.service';


@IonicPage({
    name: 'employer-view',
    segment: 'employer-view/:employer_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-employer-view',
  templateUrl: 'view.html'
})
export class EmployerViewPage {
  
  public segment = 'details';
  
  public loading: boolean; 
  
  public employer_uuid: string;
  public employer: Employer;

  constructor(
    params: NavParams,
    public navCtrl: NavController,
    private employerService: EmployerService
  ) {
    this.employer = params.get('model');
    this.employer_uuid = params.get('employer_uuid');
  }
  
  ionViewDidLoad() {
    if(!this.employer) 
      this.loadDetail();
  }

  /**
   * Load employer detail 
   */
  loadDetail() {
    this.loading = true; 

    this.employerService.detail(this.employer_uuid).subscribe(data => {
      this.loading = false; 

      this.employer = data; 
    });
  }

  /**
   * Open agent detail page 
   */
  openAgentDetail(model) {
    this.navCtrl.push('agent-view', {
      'agent_uuid': model.agent_uuid
    });
  }

  /**
   * Employer selected
   */
  rowSelected(model) {
    this.navCtrl.push('agent-view', {
     'model': model
    });
  }

  /**
   * Job selected
   */
  jobSelected(model) {
    this.navCtrl.push('job-view', {
     'model': model,
     'job_uuid': model.job_uuid
    });
  }
}
