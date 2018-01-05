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
    payment_type_id: null,
    date: null,
    employer: null,
    employer_id : null,
    agent: null,
    agent_id : null,
    job : null,
    job_id : null,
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
      payment_type_id: null,
      date: null,
      employer: null,
      employer_id : null,
      agent: null,
      agent_id : null,
      job : null,
      job_id : null,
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
        this.filterParams.employer_id = data.employer.employer_id;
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
        this.filterParams.agent_id = data.agent.agent_id;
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
        this.filterParams.job_id = data.job.job_id;
      }
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';
    
    if(this.filterParams.payment_type_id)
      url += '&payment_type_id=' + this.filterParams.payment_type_id;    

    if(this.filterParams.date)
      url += '&date=' + this.filterParams.date;    
      
    if(this.filterParams.employer_id)
      url += '&employer_id=' + this.filterParams.employer_id;    

    if(this.filterParams.agent_id)
      url += '&agent_id=' + this.filterParams.agent_id;    
    
    if(this.filterParams.job_id)
      url += '&job_id=' + this.filterParams.job_id;   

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
