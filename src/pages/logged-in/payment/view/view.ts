import { Component } from '@angular/core';
import {NavParams, LoadingController, AlertController, IonicPage} from 'ionic-angular';
//Models
import {Payment} from "../../../../models/payment";
//Services 
import { PaymentService } from '../../../../providers/logged-in/payment.service';

@IonicPage({
    name: 'payment-view',
    segment: 'payment-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-payment-view',
  templateUrl: 'view.html'
})
export class PaymentViewPage {
  
  public payment: Payment;

  constructor(
    params: NavParams,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    public paymentService: PaymentService
  ) {
    this.payment = params.get('model');
  }

  /**
   * Refund to user 
   */
  refund() {
    let alert = this.alertCtrl.create({
      title: 'Confirm refund',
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
  refundConfirm() {
    let loading = this.loadingCtrl.create({
      content: 'Please wait...'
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
