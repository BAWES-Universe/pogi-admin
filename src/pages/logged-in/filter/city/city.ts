import { Component } from '@angular/core';
import { AlertController, LoadingController, ViewController } from 'ionic-angular';
//services
import { CityService } from '../../../../providers/logged-in/city.service';

@Component({
    selector: 'page-city',
    templateUrl: 'city.html'
})
export class CityPage {

    public cityListData: any[] = [];
    private page: number = 0;//0 based pagination 
    public totalPage = 0;
    private query: string = '';

    public noCityToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private cityService: CityService,
        private _viewCtrl: ViewController,
        private _alertCtrl: AlertController,
        public loadingCtrl: LoadingController
    ) {
    }

    ionViewDidEnter() {
        this.loadData('');
    }

    /**
     * Load the items
     * @param {*} ev 
     * @memberof SearchItemPage
     */
    onSearchInput(ev: any) {
        this.page = 0;
        //Hide add button on new search start
        this.noCityToList = false;
        // Load new set of items based on user input 
        this.cityListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.cityService.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.cityListData = response.json();
      
            if (this.cityListData.length == 0)
                this.noCityToList = true;
        });
    }

    /*
     * Method perform infinite scroll which 
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {
        if (this.page >= this.totalPage) {
            return infiniteScroll.complete();
        }

        this.page += 1;
        this.cityService.list(this.page, { keyword: this.query }).subscribe(items => {
            for (let item of items.json()) {
                this.cityListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select city
     * @param m 
     */
    rowSelected(m) {
        
        //if from algolia 
        if(m.objectID)
            m.city_id = m.objectID;

        this._viewCtrl.dismiss({ 'city': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};//{ 'citys': this.citys };
        this._viewCtrl.dismiss(data);
    }
}
