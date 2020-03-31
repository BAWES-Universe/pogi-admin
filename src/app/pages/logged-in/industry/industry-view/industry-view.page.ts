import { Component, OnInit } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
// models
import { Industry } from 'src/app/models/industry';
// services
import { IndustryService } from 'src/app/services/logged-in/industry.service';


@Component({
  selector: 'app-industry-view',
  templateUrl: './industry-view.page.html',
  styleUrls: ['./industry-view.page.scss'],
})
export class IndustryViewPage implements OnInit {

  public industry_uuid: string;
  public industry: Industry;

  constructor(
    public route: ActivatedRoute,
    public _loadingCtrl: LoadingController,
    public industryService: IndustryService
  ) {
  }

  ngOnInit() {
  }

  ionViewDidEnter() {
    // this.industry = params.get('model');
    this.industry_uuid = this.route.snapshot.paramMap.get('industry_uuid');

    this.loadData();
  }

  /**
   * Load industry detail
   */
  async loadData() {
    const loader = await this._loadingCtrl.create();
    loader.present();

    this.industryService.view(this.industry_uuid).subscribe(data => {
      this.industry = data;
    },
    error => { },
    () => {
      loader.dismiss();
    });
  }
}
