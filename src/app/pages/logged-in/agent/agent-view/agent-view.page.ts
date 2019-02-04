import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
//services 
import { AgentService } from 'src/app/services/logged-in/agent.service';
import { PaymentService } from 'src/app/services/logged-in/payment.service';
import { CommonService } from 'src/app/services/common.service';
import { InvoiceService } from 'src/app/services/logged-in/invoice.service';
//models
import { Agent } from 'src/app/models/agent';
import { StripeSource } from 'src/app/models/stripe.source';
import { Invoice } from 'src/app/models/invoice';


@Component({
  selector: 'app-agent-view',
  templateUrl: './agent-view.page.html',
  styleUrls: ['./agent-view.page.scss'],
})
export class AgentViewPage implements OnInit {

  private agent: Agent;

  private agent_uuid: string;

  public segment = 'details';

  public initials;

  public bgColorsAvailable: string[] = [
    "#39ca74",
    "#29bb9c",
    "#f19b2c",
    "#e54d42",
    "#3a99d8",
    "#f0c330",
  ];
  
  public bgColorWhenNoPhoto: string;

  public cardList: StripeSource[];

  private loadingInvoice: boolean = false; 
  
  private currentPage;
  private totalPage;
  private totalInvoices;
  
  private invoices: Invoice[];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private alertCtrl: AlertController,
    private _loadingCtrl: LoadingController,
    private agentService: AgentService,
    private commonService: CommonService,
    private paymentService: PaymentService,
    private invoiceService: InvoiceService
  ) {
  }

  ngOnInit() {
    this.agent_uuid = this.route.snapshot.paramMap.get('agent_uuid');

    this.loadData();

    this.loadCardsData();
    this.loadInvoice();
  }

  /**
   * Load agent's detail 
   */
  async loadData() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.agentService.view(this.agent_uuid).subscribe(data => {
      loader.dismiss();
      
      this.agent = data;

      this.getInitials();
    }, _ => { 
      loader.dismiss();
    });
  }

  /**
   * Card selected
   */
  cardSelected(card) {
    this.router.navigate(['card-detail', {
      stripe_source_uuid: card.stripe_source_uuid
    }]);
  }

  /**
   * Get avatar placeholder
   */
  getInitials() {
    if (!this.agent.profile_photo) {
      let name = this.agent.first_name + ' ' + this.agent.last_name;
      let initials = name.match(/\b\w/g) || [];
      this.initials = ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();

      // get which color to use
      let colorNumber = (this.initials.charCodeAt(0)) % this.bgColorsAvailable.length;
      this.bgColorWhenNoPhoto = this.bgColorsAvailable[colorNumber];
    }
  }

  /**
   * Load All cards saved by agent
   */
  loadCardsData() {
    this.paymentService.listAgentCard(this.agent_uuid).subscribe(response => {
      this.cardList = response.json();
    });
  }

  /**
   * change agent status
   * @param status 
   */
  async changeStatus(status: number) {
    let confirm = await this.alertCtrl.create({
      header: 'Change Agent Status',
      message: 'Are you sure you want to change agent status?',
      buttons: [
        {
          text: 'Yes',
          handler: _ => this.confirmdStatusChange(status)
        },
        {
          text: 'No',
          handler: () => { }
        }
      ]
    });
    confirm.present();
  }

  /**
   * on status change confirm 
   * @param status 
   */
  async confirmdStatusChange(status) {
    let loader = await this._loadingCtrl.create();
    loader.present();
    
    this.agentService.statusChange(this.agent.agent_uuid, status).subscribe(response => {

      if (response.operation == 'success') {
        this.agent.status = status;
      } else {
        this.alertCtrl.create({
          message: this.commonService.errorMessage(response.message),
          buttons: ["Ok"]
        }).then(alert => alert.present());
      }

      loader.dismiss();
    }, _ => {
      loader.dismiss();
    })
  }

  /**
   * Load invoices 
   */
  loadInvoice() {
    this.loadingInvoice = true;

    let urlParams = '&agent_uuid=' + this.agent_uuid;

    this.invoiceService.list(1, urlParams).subscribe(response => {
      this.loadingInvoice = false;

      this.currentPage = 1;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalInvoices = response.headers.get('X-Pagination-Total-Count');
      this.invoices = response.json();
    },
      error => {
        this.loadingInvoice = false;
      });
  }

  /**
   * Load invoice on scroll to down 
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    let urlParams = '&agent_uuid=' + this.agent_uuid;

    this.invoiceService.list(this.currentPage, urlParams).subscribe(response => {
      for (let invoice of response.json()) {
        this.invoices.push(invoice);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Open invoice detail page 
   * @param invoice 
   */
  invoiceSelected(invoice) {
    this.router.navigate(['invoice-view', {
      'invoice_uuid': invoice.invoice_uuid
    }]);
  }

  /**
   * open employer detail page 
   * @param employer 
   */
  showEmployerDetail(employer) {
    this.router.navigate(['employer-view', {
      'employer_uuid': employer.employer_uuid
    }]);
  }
}
