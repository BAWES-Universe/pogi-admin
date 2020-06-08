import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {AlertController} from '@ionic/angular';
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
  public loading = false;

  constructor(
    public route: ActivatedRoute,
    public alertCtrl: AlertController,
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
    this.loading = true;

    this.paymentService.view(this.payment_uuid).subscribe(data => {
      this.payment = data;
      this.loading = false;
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
    this.loading = true;

    this.paymentService.refund(this.payment.stripePayment.id).subscribe(data => {
      this.loading = false;
      this.payment.stripeRefund = data.stripeRefund;
    }, err => {
      this.loading = false;
    });
  }
}
