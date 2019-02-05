import { Component } from '@angular/core';
import { NavParams, LoadingController, AlertController, IonicPage, NavController } from 'ionic-angular';
//Models
import { Invoice } from "../../../../models/invoice";
//Services 
import { InvoiceService } from '../../../../providers/logged-in/invoice.service';

@IonicPage({
    name: 'invoice-view',
    segment: 'invoice-view/:invoice_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-invoice-view',
  templateUrl: 'invoice-view.html'
})
export class InvoiceViewPage {
  
  public segment = 'detail'; 

  public invoice_uuid: string; 
  public invoice: Invoice;

  constructor(
    params: NavParams,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    public navCtrl: NavController,
    private _loadingCtrl: LoadingController,
    public invoiceService: InvoiceService
  ) {
    this.invoice_uuid = params.get('invoice_uuid');
    this.invoice = params.get('invoice');    
  }

  ionViewDidLoad() {    
    if(!this.invoice)
        this.loadData();
  }

  /**
   * View invoice detail 
   */
  loadData() {
    let loader = this._loadingCtrl.create();
    loader.present();

    this.invoiceService.view(this.invoice_uuid).subscribe(data => {
      this.invoice = data;
    },
        error1 => {},
        ()=>{loader.dismissAll();}
        );
  }

  /**
   * Open payment detail page 
   * @param payment 
   */
  paymentSelected(payment) {
    this.navCtrl.push('payment-view', {
      'payment_uuid': payment.payment_uuid
    });
  }
}
