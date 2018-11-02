import { Component } from '@angular/core';
import { IonicPage, NavParams } from 'ionic-angular';
// Models
import { City } from '../../../../models/city';
import { CityService } from "../../../../providers/logged-in/city.service";

@IonicPage({
    name: 'city-view',
    segment: 'city-view/:city_uuid',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-city-view',
    templateUrl: 'city-view.html'
})
export class CityViewPage {

    public city: City;
    public city_uuid = '';
    public loading: boolean = false;

    constructor(
        params: NavParams,
        public cityService: CityService,
        public _params: NavParams
    ) {
        if (params.get('model')) {
            this.city = params.get('model');
        } else {
            let city_uuid = this._params.get('city_uuid');
            if (city_uuid) {
                this.loadData(city_uuid);
            }
        }
    }

    /**
     * load city data
     * @param city_uuid
     */
    loadData(city_uuid) {
        this.loading = true;
        this.cityService.detail(city_uuid).subscribe(response => {
            this.city = response;
        }, error1 => { }, () => { this.loading = false; })
    }
}
