import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
//services
import { CountryService } from 'src/app/services/logged-in/country.service';
//models
import { Country } from 'src/app/models/country';


@Component({
    selector: 'app-country',
    templateUrl: './country.page.html',
    styleUrls: ['./country.page.scss'],
})
export class CountryPage implements OnInit {

    public countryListData: any[] = [];
    public page: number = 1;
    public totalPage = 0;
    public query: string = '';

    public loading;
    public noDataToList = false;

    public countrySelected;

    public canSelectMultple = true;

    constructor(
        public route: ActivatedRoute,
        public countryService: CountryService,
        public modalCtrl: ModalController
    ) {
    }

    ngOnInit() { }

    ionViewDidEnter() {

        this.countrySelected = this.route.snapshot.paramMap.get('countrySelected');

        if (!this.countrySelected)
            this.countrySelected = [];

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
        this.query = ev.target.value;
        this.page = 1;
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

            if (this.countryListData.length == 0) {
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

        if (this.page >= this.totalPage) {
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.countryService.list(this.page, this.query).subscribe(items => {

            for (let item of items.json()) {
                this.countryListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();

        }, err => {
            infiniteScroll.target.complete();
        });
    }

    /**
     * Remove if already added else add to selected country list 
     * @param country 
     */
    rowSelected(country: Country) {
        if(!this.canSelectMultple) {
            this.modalCtrl.dismiss({
                country: country
            });
        } else if (this.isSelected(country)) {
            this.remove(country);
        } else {
            this.countrySelected.push(country);
        }
    }

    /**
     * Remove country from selected list 
     */
    remove(m: Country) {

        let countrySelected: Country[] = [];

        for (let i of this.countrySelected) {
            if (i.country_uuid != m.country_uuid)
                countrySelected.push(i);
        }

        this.countrySelected = countrySelected;
    }

    /**
     * Check if added in selected country list
     * @param m 
     */
    isSelected(m: Country) {
        for (let i of this.countrySelected) {
            if (i.country_uuid == m.country_uuid)
                return true;
        }
        return false;
    }

    /**
     * close the model
     */
    dismiss() {
        let data = { 'countrySelected': this.countrySelected };
        this.modalCtrl.dismiss(data);
    }
}
