import { Component } from '@angular/core';
import { IonicPage, NavParams, ViewController } from 'ionic-angular';
//Services
import { CountryService } from '../../../../../../../providers/logged-in/country.service';
//Models
import { Country } from '../../../../../../../models/country';


/**
 * Page to open as modal to select country 
 */
@IonicPage({
    name: 'country',
    segment: 'country',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-country',
  templateUrl: 'country.html'
})
export class CountryPage {

    public countryListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public loading;
    public noDataToList = false; 
    
    public countrySelected: Country[] = [];

    constructor(
        public navParams: NavParams,
        private countryService: CountryService,
        private _viewCtrl: ViewController,
    ) {
        this.countrySelected = this.navParams.get('countrySelected');

        if(!this.countrySelected)
            this.countrySelected = [];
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
        // Load new set of items based on user input 
        this.countryListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load countrys
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.noDataToList = false;

        this.countryService.list(this.page, keyword).subscribe(response => {
            this.loading = false;

            this.countryListData = response.json();
            this.totalPage = response.headers.get('X-Pagination-Page-Count');

            if(this.countryListData.length == 0) {
                this.noDataToList = true;
            }
		}, err => {
            this.loading = false;
        });
	}
    
    /*
     * Method perform infinite scroll which 
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {
        
        if(this.page >= this.totalPage)
        {
            return infiniteScroll.complete();
        }
        
        this.page += 1;

        this.countryService.list(this.page, this.query).subscribe(items => {

            for(let item of items.json()) {
                this.countryListData.push(item);
            }
            infiniteScroll.complete();

        }, err => {
            infiniteScroll.complete();
        });
    }

    /**
     * Remove if already added else add to selected country list 
     * @param m 
     */
    rowSelected(m: Country) {
        if(this.isSelected(m)) {
            this.remove(m);
        } else {
            this.countrySelected.push(m);
        }
    }

    /**
     * Remove country from selected list 
     */
    remove(m: Country) {
        
        let countrySelected: Country[] = [];
        
        for(let i of this.countrySelected) {
            if(i.country_uuid != m.country_uuid) 
                countrySelected.push(i);
        }

        this.countrySelected = countrySelected;
    }
    
    /**
     * Check if added in selected country list
     * @param m 
     */
    isSelected(m: Country) {
        for(let i of this.countrySelected) {
            if(i.country_uuid == m.country_uuid)
                return true;
        }
        return false;
    }

    /**
     * close the model
     */
    dismiss() {
        let data = { 'countrySelected': this.countrySelected };
        this._viewCtrl.dismiss(data);
    }
}
