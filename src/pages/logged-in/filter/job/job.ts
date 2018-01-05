import { Component } from '@angular/core';
import { AlertController, LoadingController, ViewController } from 'ionic-angular';
//services
import { JobService } from '../../../../providers/logged-in/job.service';

@Component({
    selector: 'page-job',
    templateUrl: 'job.html'
})
export class JobPage {

    public jobListData: any[] = [];
    private page: number = 0;//0 based pagination 
    public totalPage = 0;
    private query: string = '';

    public noJobToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private jobService: JobService,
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
        this.noJobToList = false;
        // Load new set of items based on user input 
        this.jobListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.jobService.list(this.page, '&job_title=' + keyword).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.jobListData = response.json();
      
            if (this.jobListData.length == 0)
                this.noJobToList = true;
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
        this.jobService.list(this.page, '&job_title=' + this.query).subscribe(items => {
            for (let item of items.json()) {
                this.jobListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select job
     * @param m 
     */
    rowSelected(m) {
        
        //if from algolia 
        if(m.objectID)
            m.job_id = m.objectID;

        this._viewCtrl.dismiss({ 'job': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
