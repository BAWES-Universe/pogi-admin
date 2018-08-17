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

  constructor(
    params: NavParams,
    public alertCtrl : AlertController,
    public _loadingCtrl: LoadingController,
    public _navCtrl : NavController,
    public paymentService: PaymentService,
    public invoiceService: InvoiceService,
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
      loader.dismiss();

      this.agent = data; 
    });
  }

  /**
   * Card selected
   */
  cardSelected(card){
    this._navCtrl.push('card-detail', {
      card:card
    });
  }
  
  /**
   * Load All cards saved by agent
   */
  loadCardsData(){
    this.paymentService.listAgentCard(this.agent_uuid).subscribe(response => {
      this.cardList = response.json();
    });  
  }  
  
  addCredits() {
      let alert = this.alertCtrl.create({
          title: 'Add Credits',
          inputs: [
              {
                  name: 'credits',
                  placeholder: 'Credits'
              },
          ],
          buttons: [
              {
                  text: 'Cancel',
                  role: 'cancel',
                  handler: data => {
                      console.log('Cancel clicked');
                  }
              },
              {
                  text: 'add',
                  handler: data => {
                    if (data.credits) {
                        this.paymentService.addCredits(this.agent.agent_uuid,data.credits).subscribe(response => {
                          if (response.operation == 'success') {
                            this.agent = response.model;
                          }
                          this.toastCtrl.create({
                              message: response.message,
                              duration: 3000
                          }).present();
                        });
                    } else {
                      return false;
                    }
                  }
              }
          ]
      });
      alert.present();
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
                loader.dismiss();
                if (response.operation == 'success') {
                    this.agent.status =  status;
                } else {
                  this.alertCtrl.create({
                    message: response.message,
                    buttons: ["Ok"]
                  }).present();
                }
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
}
