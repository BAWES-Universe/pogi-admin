import { Component } from '@angular/core';
import {IonicPage, ViewController} from 'ionic-angular';
//Services
import {CountryService} from "../../../../../providers/logged-in/country.service";
import {ConclusionService} from "../../../../../providers/logged-in/conclusion.service";

@IonicPage({
    name: 'question-conclusion',
    segment: 'question-conclusion',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-question-conclusion',
    templateUrl: 'question-conclusion.html'
})
export class QuestionConclusionPage {

    public listData: any[] = [];
    private page: number = 1;
    private totalPage: number = 0;
    private query: string = '';
    public loading:boolean = false;

    constructor(
        private _service: ConclusionService,
        private _viewCtrl: ViewController,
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
        // Load new set of items based on user input
        this.listData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load data
     * @param keyword
     */
    loadData(keyword) {
        this.loading = true;
        this._service.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false;
            this.listData = response.json();
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
        });
    }

    /*
     * Method perform infinite scroll which
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {

        if(this.page == this.totalPage)
        {
            return infiniteScroll.complete();
        }

        this.page += 1;
        this._service.list(this.page, { keyword: this.query }).subscribe(items => {
            for(let item of items.json()) {
                this.listData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select country
     * @param country
     */
    rowSelected(country) {
        let data = { 'conclusion': country };
        console.log(data);
        this._viewCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
