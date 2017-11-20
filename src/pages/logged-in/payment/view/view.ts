import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import {Payment} from "../../../../models/payment";

@Component({
  selector: 'page-payment-view',
  templateUrl: 'view.html'
})
export class PaymentViewPage {
  
  public payment: Payment;

  constructor(
    params: NavParams
  ) {
    this.payment = params.get('model');
  }
}
