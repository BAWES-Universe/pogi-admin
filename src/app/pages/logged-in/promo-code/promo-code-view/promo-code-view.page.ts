import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
//models
import { PromoCode } from 'src/app/models/promo.code';
//services
import { PromoCodeService } from 'src/app/services/logged-in/promo.code.service';


@Component({
  selector: 'app-promo-code-view',
  templateUrl: './promo-code-view.page.html',
  styleUrls: ['./promo-code-view.page.scss'],
})
export class PromoCodeViewPage implements OnInit {

  public segment: string = 'detail';

  public promoCode: PromoCode;
  public code_uuid: string;

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private loadingCtrl: LoadingController,
    private promoCodeService: PromoCodeService
  ) {

  }

  ngOnInit() { }

  ionViewDidEnter() {
    //this.promoCode = params.get('model');
    this.code_uuid = this.route.snapshot.paramMap.get('code_uuid');

    this.loadData();
  }

  /**
   * Load promo code details
   */
  async loadData() {
    let loader = await this.loadingCtrl.create();
    loader.present();

    this.promoCodeService.view(this.code_uuid).subscribe(data => {
      loader.dismiss();
      this.promoCode = data;
    }, _ => {
      loader.dismiss();
    })
  }
}
