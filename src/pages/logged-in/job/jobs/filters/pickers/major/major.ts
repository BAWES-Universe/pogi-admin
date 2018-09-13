import { Component } from '@angular/core';
import { IonicPage, NavParams, ViewController } from 'ionic-angular';
//Services
import { MajorService } from '../../../../../../../providers/logged-in/major.service';
//Models
import { Major } from '../../../../../../../models/major';


/**
 * Page to open ad modal to select major 
 */
@IonicPage({
    name: 'major',
    segment: 'major',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-major',
  templateUrl: 'major.html'
})
export class MajorPage {

    public majorListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public loading;

    public majorSelected: Major[] = [];
    public noDataToList: boolean = false;

    constructor(
        public navParams: NavParams,
        private majorService: MajorService,
        private _viewCtrl: ViewController,
    ) {
        this.majorSelected = this.navParams.get('majorSelected');

        if(!this.majorSelected)
            this.majorSelected = [];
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
        this.page = 1;
        this.loadData(ev.target.value);
    }

    /**
     * Load majors
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.noDataToList = false;
        
        this.majorService.list(this.page, { keyword: keyword }).subscribe(response => {
            this.loading = false; 

            this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
            this.majorListData = response.json();

            if (this.majorListData.length == 0)
                this.noDataToList = true;
        }, err => {
            this.loading = false;
        });
	}
    
    /*
     * Method perform infinite scroll which 
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {
        
        if(this.page >= this.totalPage)
        {
            return infiniteScroll.complete();
        }
        
        this.page += 1;

        this.majorService.list(this.page, { keyword: this.query}).subscribe(items => {

            for (let item of items.json()) {
                this.majorListData.push(item);
            }

            infiniteScroll.complete();
        },
        error => { 
            infiniteScroll.complete();
        });
    }

    /**
     * Remove if already added else add to selected major list 
     * @param m 
     */
    rowSelected(m: Major) {
        if(this.isSelected(m)) {
            this.remove(m);
        } else {
            this.majorSelected.push(m);
        }
    }

    /**
     * Remove major from selected list 
     */
    remove(m: Major) {
        
        let majorSelected: Major[] = [];
        
        for(let i of this.majorSelected) {
            if(i.major_uuid != m.major_uuid) 
                majorSelected.push(i);
        }

        this.majorSelected = majorSelected;
    }
    
    /**
     * Check if added in selected major list
     * @param m 
     */
    isSelected(m) {
        
        for(let i of this.majorSelected) {
            if(i.major_uuid == m.major_uuid)
                return true;
        }
        return false;
    }

    /**
     * close the model
     */
    dismiss() {
        let data = { 'majorSelected': this.majorSelected };
        this._viewCtrl.dismiss(data);
    }
}
