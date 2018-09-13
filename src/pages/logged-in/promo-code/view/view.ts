import { Component } from '@angular/core';
import { IonicPage, NavParams, LoadingController} from 'ionic-angular';
// Models
import { PromoCode } from "../../../../models/promo.code";
// Services 
import { PromoCodeService } from '../../../../providers/logged-in/promo.code.service';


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
  public loading: boolean = false;

  constructor(
    params: NavParams,
    private loadingCtrl: LoadingController,
    private promoCodeService: PromoCodeService,
  ) {
    this.promoCode = params.get('model');
    this.code_uuid = params.get('code_uuid');
  }

  ionViewDidLoad() {
    if(!this.promoCode)
      this.loadData();
  }

  /**
   * Load promo code details
   */
  loadData() {
    let loader = this.loadingCtrl.create(); 
    loader.present(); 

    this.promoCodeService.view(this.code_uuid).subscribe(data => {
      loader.dismissAll();
      this.promoCode = data; 
    }, _ => {      
      loader.dismissAll();
    })
  }
}
