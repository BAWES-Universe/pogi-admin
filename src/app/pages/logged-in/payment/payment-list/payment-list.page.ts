import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Payment } from 'src/app/models/payment';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';
//pages
import { JobPage } from '../../filter/job/job.page';
import { EmployerPage } from '../../filter/employer/employer.page';
import { AgentViewPage } from '../../agent/agent-view/agent-view.page';


@Component({
  selector: 'page-payment-list',
  templateUrl: './payment-list.page.html',
  styleUrls: ['./payment-list.page.scss'],
})
@PreLoad('PaymentViewPage')
export class PaymentListPage implements OnInit {

  public currentPage = 1;

  public totalPage = 0;

  public loading: boolean = false;

  public payments: Payment[];

  public paymentTypeListData = [];

  public filterParams = {
    payment_type_uuid: null,
    date: null,
    employer: null,
    employer_uuid: null,
    agent: null,
    agent_uuid: null,
    job: null,
    job_uuid: null,
  };

  constructor(
    public router: Router,
    public modalCtrl: ModalController,
    public paymentService: PaymentService
  ) { }

  ngOnInit() {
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
      employer_uuid: null,
      agent: null,
      agent_uuid: null,
      job: null,
      job_uuid: null,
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
  async pickEmployer() {
    let mdl = await this.modalCtrl.create({
      component: EmployerPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['employer']) {
        this.filterParams.employer = e.data['employer'].employer_company_name;
        this.filterParams.employer_uuid = e.data['employer'].employer_uuid;
      }
    });
  }

  /**
   * Pick agent 
   */
  async pickAgent() {
    let mdl = await this.modalCtrl.create({
      component: AgentViewPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['agent']) {
        this.filterParams.agent = e.data['agent'].first_name + ' ' + e.data['agent'].last_name;
        this.filterParams.agent_uuid = e.data['agent'].agent_uuid;
      }
    });
  }

  /**
   * Pick job 
   */
  async pickJob() {
    let mdl = await this.modalCtrl.create({
      component: JobPage,
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['job']) {
        this.filterParams.job = e.data['job'].job_title;
        this.filterParams.job_uuid = e.data['job'].job_uuid;
      }
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.payment_type_uuid)
      url += '&payment_type_uuid=' + this.filterParams.payment_type_uuid;

    if (this.filterParams.date)
      url += '&date=' + encodeURIComponent(this.filterParams.date);

    if (this.filterParams.employer_uuid)
      url += '&employer_uuid=' + this.filterParams.employer_uuid;

    if (this.filterParams.agent_uuid)
      url += '&agent_uuid=' + this.filterParams.agent_uuid;

    if (this.filterParams.job_uuid)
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.payments = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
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

    this.loading = true;

    this.paymentService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for (let payments of response.json()) {
        this.payments.push(payments);
      }

      this.loading = false;

      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['payment-view', model.payment_uuid]);
  }
}
