import { Component } from '@angular/core';
import {NavParams, LoadingController, AlertController, IonicPage, ViewController, NavController} from 'ionic-angular';
import { StripeSource } from '../../../../../models/stripe.source';

@IonicPage({
    name: 'card-detail',
    segment: 'card-detail',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-card-detail',
  templateUrl: 'card-detail.html'
})
export class CardViewPage {
  
  public card: StripeSource;

  constructor(
    params: NavParams,
    private _viewCtrl: ViewController,
    public _navCtrl:NavController,
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
  ) {
    this.card = params.get('card');
  }

  dismiss()
  {
    this._viewCtrl.dismiss();
  }

  paymentDetail(payment) {
    this._navCtrl.push('payment-view',{'payment_uuid':payment.payment.payment_uuid});
  }
}
