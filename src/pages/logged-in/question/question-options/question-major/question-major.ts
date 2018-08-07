import { Component } from '@angular/core';
import {IonicPage, ViewController} from 'ionic-angular';
//Services
import { MajorService } from '../../../../../providers/logged-in/major.service';

@IonicPage({
    name: 'question-major',
    segment: 'question-major',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-question-major',
  templateUrl: 'question-major.html'
})
export class QuestionMajorPage {

    public majorListData: any[] = [];
    private page: number = 1;
    private totalPage: number = 0;
    private query: string = '';
    public loading:boolean = false;

    constructor(
        private majorService: MajorService,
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
        this.majorListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load majors
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.majorService.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false;
            this.majorListData = response.json();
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
        this.majorService.list(this.page, { keyword: this.query }).subscribe(items => {
            for(let item of items.json()) {
                this.majorListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select major
     * @param major 
     */
    rowSelected(major) {
        let data = { 'major': major };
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
