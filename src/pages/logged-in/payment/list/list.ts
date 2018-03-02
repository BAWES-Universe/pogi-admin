import { Component } from '@angular/core';
import { ModalController, NavController } from 'ionic-angular';
// Pages
import { PaymentViewPage } from '../view/view';
import { AgentPage } from '../../filter/agent/agent';
import { EmployerPage } from '../../filter/employer/employer';
import { JobPage } from '../../filter/job/job';
// Providers
import { PaymentService } from '../../../../providers/logged-in/payment.service';
// Models
import { Payment } from '../../../../models/payment';

@Component({
  selector: 'page-payment-list',
  templateUrl: 'list.html'
})
export class PaymentListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;
  public payments: Payment[];

  public paymentTypeListData = [];

  public filterParams = {
    payment_type_uuid: null,
    date: null,
    employer: null,
    employer_uuid : null,
    agent: null,
    agent_uuid : null,
    job : null,
    job_uuid : null,
  };

  constructor(
    public navCtrl: NavController,
    public modalCtrl: ModalController, 
    public paymentService: PaymentService
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }
  
  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      payment_type_uuid: null,
      date: null,
      employer: null,
      employer_uuid : null,
      agent: null,
      agent_uuid : null,
      job : null,
      job_uuid : null,
    };
    this.loadData(1);    
  }

  /**
   * Load payment types 
   */
  loadTypes() {
    //paymentTypeListData
  }

  /**
   * Pick employer 
   */
  pickEmployer() {
    let mdl = this.modalCtrl.create(EmployerPage);
    mdl.present();
    mdl.onDidDismiss(data => {
      if (data && data.employer) {
        this.filterParams.employer = data.employer.employer_company_name;
        this.filterParams.employer_uuid = data.employer.employer_uuid;
      }
    });
  }

  /**
   * Pick agent 
   */
  pickAgent() {
    let mdl = this.modalCtrl.create(AgentPage);
    mdl.present();
    mdl.onDidDismiss(data => {
      if (data && data.agent) {
        this.filterParams.agent = data.agent.first_name + ' ' + data.agent.last_name;
        this.filterParams.agent_uuid = data.agent.agent_uuid;
      }
    });
  }

  /**
   * Pick job 
   */
  pickJob() {
    let mdl = this.modalCtrl.create(JobPage);
    mdl.present();
    mdl.onDidDismiss(data => {
      if (data && data.job) {
        this.filterParams.job = data.job.job_title;
        this.filterParams.job_uuid = data.job.job_uuid;
      }
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';
    
    if(this.filterParams.payment_type_uuid)
      url += '&payment_type_uuid=' + this.filterParams.payment_type_uuid;    

    if(this.filterParams.date)
      url += '&date=' + this.filterParams.date;    
      
    if(this.filterParams.employer_uuid)
      url += '&employer_uuid=' + this.filterParams.employer_uuid;    

    if(this.filterParams.agent_uuid)
      url += '&agent_uuid=' + this.filterParams.agent_uuid;    
    
    if(this.filterParams.job_uuid)
      url += '&job_uuid=' + this.filterParams.job_uuid;   

    return url;
  }

  /**
   * load payments
   * @param page 
   */
  loadData(page: number) {

    this.payments = [];

    this.loading = true;
    this.paymentService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.payments = response.json();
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

    this.paymentService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for(let payments of response.json()) {
        this.payments.push(payments);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(PaymentViewPage, {
      'model': model
    });
  }
}
