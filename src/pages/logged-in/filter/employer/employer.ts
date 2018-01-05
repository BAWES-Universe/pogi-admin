import { Component } from '@angular/core';
import { AlertController, LoadingController, ViewController } from 'ionic-angular';
//services
import { EmployerService } from '../../../../providers/logged-in/employer.service';

@Component({
    selector: 'page-employer',
    templateUrl: 'employer.html'
})
export class EmployerPage {

    public employerListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public noEmployerToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private employerService: EmployerService,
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
        this.noEmployerToList = false;
        // Load new set of items based on user input 
        this.employerListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.employerService.list(this.page, '&employer_company_name=' + keyword).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.employerListData = response.json();
      
            if (this.employerListData.length == 0)
                this.noEmployerToList = true;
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
        this.employerService.list(this.page, '&employer_company_name=' + this.query).subscribe(items => {
            for (let item of items.json()) {
                this.employerListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select employer
     * @param m 
     */
    rowSelected(m) {
        
        //if from algolia 
        if(m.objectID)
            m.employer_id = m.objectID;

        this._viewCtrl.dismiss({ 'employer': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
