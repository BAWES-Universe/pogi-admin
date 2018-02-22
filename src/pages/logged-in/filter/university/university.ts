import { Component } from '@angular/core';
import { AlertController, LoadingController, ViewController } from 'ionic-angular';
//services
import { UniversityService } from '../../../../providers/logged-in/university.service';

@Component({
    selector: 'page-university',
    templateUrl: 'university.html'
})
export class UniversityPage {

    public universityListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public noUniversityToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private universityService: UniversityService,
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
        this.page = 1;
        //Hide add button on new search start
        this.noUniversityToList = false;
        // Load new set of items based on user input 
        this.universityListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.universityService.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.universityListData = response.json();
      
            if (this.universityListData.length == 0)
                this.noUniversityToList = true;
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
        this.universityService.list(this.page, { keyword : this.query }).subscribe(items => {
            for (let item of items.json()) {
                this.universityListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select university
     * @param m 
     */
    rowSelected(m) {
        
        //if from algolia 
        if(m.objectID)
            m.university_id = m.objectID;

        this._viewCtrl.dismiss({ 'university': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
