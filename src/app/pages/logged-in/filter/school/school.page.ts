import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, ModalController } from '@ionic/angular';
//services
import { SchoolService } from 'src/app/services/logged-in/school.service';


@Component({
    selector: 'app-school',
    templateUrl: './school.page.html',
    styleUrls: ['./school.page.scss'],
})
export class SchoolPage implements OnInit {

    public schoolListData: any[] = [];
    public page: number = 1;
    public totalPage = 0;
    public query: string = '';
    public data_source: number;

    public noSchoolToList: boolean = false;

    public loading: boolean = false;

    constructor(
        public route: ActivatedRoute,
        public schoolService: SchoolService,
        public loadingCtrl: LoadingController,
        public modalCtrl: ModalController
    ) {
    }

    ngOnInit() { }

    ionViewDidEnter() {
        this.data_source = this.route.snapshot.params.data_source;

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

        this.schoolService.list(this.page, {
            data_source: this.data_source,
            keyword: keyword
        }).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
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
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.schoolService.list(this.page, {
            data_source: this.data_source,
            keyword: this.query
        }).subscribe(items => {
            for (let item of items.json()) {
                this.schoolListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select school
     * @param school
     */
    rowSelected(school) {
        this.modalCtrl.dismiss({ 'school': school });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this.modalCtrl.dismiss(data);
    }
}
