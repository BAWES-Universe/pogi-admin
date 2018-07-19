import { Component } from '@angular/core';
import {NavParams, LoadingController, AlertController, IonicPage, ViewController} from 'ionic-angular';
//Models
import {Payment} from "../../../../models/payment";
import { StripeSource } from '../../../../models/stripe.source';
//Services 
import { PaymentService } from '../../../../providers/logged-in/payment.service';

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
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
  ) {
    this.card = params.get('card');
  }

  dismiss()
  {
    this._viewCtrl.dismiss();
  }
}
