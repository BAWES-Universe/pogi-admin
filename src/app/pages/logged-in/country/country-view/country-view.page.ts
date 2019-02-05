import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
//services
import { CountryService } from 'src/app/services/logged-in/country.service';
//models
import { Country } from 'src/app/models/country';


@Component({
  selector: 'app-country-view',
  templateUrl: './country-view.page.html',
  styleUrls: ['./country-view.page.scss'],
})
export class CountryViewPage implements OnInit {

  public country_uuid: string;
  public country: Country;

  constructor(
    private _loadingCtrl: LoadingController,
    private countryService: CountryService,
    private route: ActivatedRoute
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.country_uuid = this.route.snapshot.paramMap.get('country_uuid');
    //this.country = params.get('model');

    this.loadData();
  }

  /**
   * Load data 
   */
  async loadData() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.countryService.view(this.country_uuid).subscribe(data => {
      this.country = data;
    }, error => { 
    },() => {
      loader.dismiss();
    });
  }
}
