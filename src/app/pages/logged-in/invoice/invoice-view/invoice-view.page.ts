import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
//services
import { InvoiceService } from 'src/app/services/logged-in/invoice.service';
//models
import { Invoice } from 'src/app/models/invoice';


@Component({
  selector: 'page-invoice-view',
  templateUrl: './invoice-view.page.html',
  styleUrls: ['./invoice-view.page.scss'],
})
export class InvoiceViewPage implements OnInit {

  public segment = 'detail';

  public invoice_uuid: string;
  public invoice: Invoice;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    private _loadingCtrl: LoadingController,
    public invoiceService: InvoiceService
  ) {
  }

  ngOnInit() {
    this.invoice_uuid = this.route.snapshot.params.get('invoice_uuid');
    //this.invoice = params.get('invoice');    

    this.loadData();
  }

  /**
   * View invoice detail 
   */
  async loadData() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.invoiceService.view(this.invoice_uuid).subscribe(data => {
      this.invoice = data;
    },
      error => { },
      () => {
        loader.dismiss();
      });
  }

  /**
   * Open payment detail page 
   * @param payment 
   */
  paymentSelected(payment) {
    this.router.navigate(['payment-view', {
      'payment_uuid': payment.payment_uuid
    }]);
  }
}
