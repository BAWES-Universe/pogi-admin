import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';
//models
import { Payment } from 'src/app/models/payment';


@Component({
  selector: 'page-payment-view',
  templateUrl: './payment-view.page.html',
  styleUrls: ['./payment-view.page.scss'],
})
export class PaymentViewPage implements OnInit {

  public segment = 'detail';

  public payment_uuid: string;
  public payment: Payment;

  constructor(
    private route: ActivatedRoute,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    private _loadingCtrl: LoadingController,
    public paymentService: PaymentService
  ) {

  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.payment_uuid = this.route.snapshot.paramMap.get('payment_uuid');

    this.loadData();
  }

  /**
   * View payment detail 
   */
  async loadData() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.paymentService.view(this.payment_uuid).subscribe(data => {
      this.payment = data;
      loader.dismiss();
    });
  }

  /**
   * Refund to user 
   */
  async refund() {
    let alert = await this.alertCtrl.create({
      header: 'Confirm refund',
      message: 'Do you want to give refund to agent?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: () => {
            this.refundConfirm();
          }
        }
      ]
    });
    alert.present();
  }

  /**
   * Refund confirm 
   */
  async refundConfirm() {
    let loading = await this.loadingCtrl.create({
      message: 'Please wait...'
    });
    loading.present();

    this.paymentService.refund(this.payment.stripePayment.id).subscribe(data => {
      loading.dismiss();
      this.payment.stripeRefund = data.stripeRefund;
    }, err => {
      loading.dismiss();
    });
  }
}
