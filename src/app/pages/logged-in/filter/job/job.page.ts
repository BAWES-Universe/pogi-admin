import { Component, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
//services
import { JobService } from 'src/app/services/logged-in/job.service';


@Component({
    selector: 'page-job',
    templateUrl: './job.page.html',
    styleUrls: ['./job.page.scss'],
})
export class JobPage implements OnInit {

    public jobListData: any[] = [];
    
    public page: number = 0;//0 based pagination 
    public totalPage = 0;
    public query: string = '';

    public noJobToList: boolean = false;

    public loading: boolean = false;

    constructor(
        public jobService: JobService,
        public modalCtrl: ModalController,
        public loadingCtrl: LoadingController
    ) {
    }

    ngOnInit() {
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
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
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
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.jobService.list(this.page, '&job_title=' + this.query).subscribe(items => {
            for (let item of items.json()) {
                this.jobListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select job
     * @param m 
     */
    rowSelected(m) {
        this.modalCtrl.dismiss({ 'job': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this.modalCtrl.dismiss(data);
    }
}
