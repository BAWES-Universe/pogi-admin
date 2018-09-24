import { Component } from '@angular/core';
import {IonicPage, LoadingController, ViewController} from 'ionic-angular';
//services
import { SchoolService } from '../../../../providers/logged-in/school.service';

@IonicPage({
    name: 'school',
    segment: 'school',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-school',
    templateUrl: 'school.html'
})
export class SchoolPage {

    public schoolListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public noSchoolToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private schoolService: SchoolService,
        private _viewCtrl: ViewController,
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
        this.page = 1;
        //Hide add button on new search start
        this.noSchoolToList = false;
        // Load new set of items based on user input 
        this.schoolListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.schoolService.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.schoolListData = response.json();
      
            if (this.schoolListData.length == 0)
                this.noSchoolToList = true;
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
        this.schoolService.list(this.page, { keyword : this.query }).subscribe(items => {
            for (let item of items.json()) {
                this.schoolListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select school
     * @param school
     */
    rowSelected(school) {
        this._viewCtrl.dismiss({ 'school': school });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
