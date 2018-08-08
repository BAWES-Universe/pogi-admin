import { Component } from '@angular/core';
import { IonicPage, NavParams} from 'ionic-angular';
// Models
import {PromoCode} from "../../../../models/promo.code";


@IonicPage({
    name: 'promo-code-view',
    segment: 'promo-code/:code_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-promo-code-view',
  templateUrl: 'view.html'
})
export class PromoCodeViewPage {
  
  public segment: string = 'detail';

  public promoCode: PromoCode;
  public code_uuid: string;

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  constructor(
    params: NavParams,
  ) {
    this.promoCode = params.get('model');
    this.code_uuid = params.get('code_uuid');
  }

  ionViewDidLoad() {
    // this.loadData();
  }
}
