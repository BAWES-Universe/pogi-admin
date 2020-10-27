import { Component, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
//services
import { CityService } from 'src/app/services/logged-in/city.service';


@Component({
    selector: 'app-city',
    templateUrl: './city.page.html',
    styleUrls: ['./city.page.scss'],
})
export class CityPage implements OnInit {

    public cityListData: any[] = [];
    public page: number = 1;
    public totalPage = 0;
    public query: string = '';

    public noCityToList: boolean = false;

    public loading: boolean = false;

    constructor(
        public cityService: CityService,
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
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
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
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.cityService.list(this.page, { keyword: this.query }).subscribe(items => {
            for (let item of items.json()) {
                this.cityListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select city
     * @param m 
     */
    rowSelected(m) {
        this.modalCtrl.dismiss({ 'city': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};//{ 'citys': this.citys };
        this.modalCtrl.dismiss(data);
    }
}
