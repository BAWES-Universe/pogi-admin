import { Component } from '@angular/core';
import {ToastController, AlertController, NavParams, LoadingController, IonicPage, ModalController, NavController} from 'ionic-angular';
// Models
import { Agent } from '../../../../models/agent';
import { Invoice } from '../../../../models/invoice';
import { StripeSource } from '../../../../models/stripe.source';
// Services 
import { PaymentService } from "../../../../providers/logged-in/payment.service";
import { AgentService } from '../../../../providers/logged-in/agent.service';
import { InvoiceService } from '../../../../providers/logged-in/invoice.service';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'agent-view',
    segment: 'agent-view/:agent_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-agent-view',
  templateUrl: 'agent-view.html'
})
export class AgentViewPage {
  
  public agent_uuid: string;

  public agent: Agent;
  public cardList: StripeSource[];

  public loadingInvoice: boolean = false; 
  public currentPage;
  public totalPage;
  public totalInvoices;

  public invoices: Invoice[];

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

  constructor(
    params: NavParams,
    public alertCtrl : AlertController,
    public _loadingCtrl: LoadingController,
    public _navCtrl : NavController,
    public paymentService: PaymentService,
    public invoiceService: InvoiceService,
    private commonService: CommonService,
    public agentService: AgentService,
    private _modalCtrl: ModalController,
    public toastCtrl: ToastController
  ) {
    this.agent = params.get('model');
    this.agent_uuid = params.get('agent_uuid');
  }
  
  ionViewWillEnter() {

    if(!this.agent) {
      this.loadData();
    } else {
      this.getInitials();
    }
  
    this.loadCardsData();
    this.loadInvoice();
  } 

  /**
   * Load agent's detail 
   */
  loadData() {
    let loader = this._loadingCtrl.create();
    loader.present();

    this.agentService.view(this.agent_uuid).subscribe(data => {
      this.agent = data; 
      
      this.getInitials();

    },error1 => {},
    ()=>{loader.dismissAll();}
    );
  }

  /**
   * Card selected
   */
  cardSelected(card){
    this._navCtrl.push('card-detail', {
      card:card
    });
  }
  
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
  loadCardsData(){
    this.paymentService.listAgentCard(this.agent_uuid).subscribe(response => {
      this.cardList = response.json();
    });  
  }  

  /**
   * change agent status
   * @param status 
   */
  changeStatus(status : number) {
    let confirm = this.alertCtrl.create({
        title: 'Change Agent Status',
        message: 'Are you sure you want to change agent status?',
        buttons: [
          {
            text: 'Yes',
            handler: () => {
            let loader = this._loadingCtrl.create();
            loader.present();
              this.agentService.statusChange(this.agent.agent_uuid,status).subscribe(response => {

                if (response.operation == 'success') {
                    this.agent.status =  status;
                } else {
                  this.alertCtrl.create({
                    message: this.commonService.errorMessage(response.message),
                    buttons: ["Ok"]
                  }).present();
                }
              },error1 => {},
                ()=>{loader.dismissAll();
              })
            }
          },
          {
            text: 'No',
            handler: () => {}
          }
        ]
      });
      confirm.present();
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

    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
   
    this.currentPage++;

    let urlParams = '&agent_uuid=' + this.agent_uuid;

    this.invoiceService.list(this.currentPage, urlParams).subscribe(response => {      
      for(let invoice of response.json()) {
        this.invoices.push(invoice);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Open invoice detail page 
   * @param invoice 
   */
  invoiceSelected(invoice) {
    this._navCtrl.push('invoice-view', {
      'invoice_uuid': invoice.invoice_uuid
    });
  }

  /**
   * open employer detail page 
   * @param employer 
   */
  showEmployerDetail(employer) {
    this._navCtrl.push('employer-view', {
      'employer_uuid': employer.employer_uuid
    });
  }
}
