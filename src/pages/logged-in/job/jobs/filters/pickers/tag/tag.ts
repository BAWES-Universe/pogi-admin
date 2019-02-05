import { Component } from '@angular/core';
import { IonicPage, NavParams, ViewController } from 'ionic-angular';
//Services
import { TagService } from '../../../../../../../providers/logged-in/tag.service';
//Models
import { Tag } from '../../../../../../../models/tag';


/**
 * Page to open as modal to select tag 
 */
@IonicPage({
    name: 'tag',
    segment: 'tag',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-tag',
  templateUrl: 'tag.html'
})
export class TagPage {

    public tagListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public loading; 
    public noTagsToList = false;

    public tagSelected: Tag[] = [];

    constructor(
        public navParams: NavParams,
        private tagService: TagService,
        private _viewCtrl: ViewController,
    ) {
        this.tagSelected = this.navParams.get('tagSelected');

        if(!this.tagSelected)
            this.tagSelected = [];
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
        this.tagListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load tags
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.noTagsToList = false;

        this.tagService.list(this.page, keyword).subscribe(response => {
            this.loading = false;

            this.tagListData = response.json();
            this.totalPage = response.headers.get('X-Pagination-Page-Count');

            if(this.tagListData.length == 0) {
                this.noTagsToList = true;
            }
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

        this.tagService.list(this.page, this.query).subscribe(items => {

            for(let item of items.json()) {
                this.tagListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Remove if already added else add to selected tag list 
     * @param m 
     */
    rowSelected(m: Tag) {
        if(this.isSelected(m)) {
            this.remove(m);
        } else {
            this.tagSelected.push(m);
        }
    }

    /**
     * Remove tag from selected list 
     */
    remove(m: Tag) {
        
        let tagSelected: Tag[] = [];
        
        for(let i of this.tagSelected) {
            if(i.tag_uuid != m.tag_uuid) 
                tagSelected.push(i);
        }

        this.tagSelected = tagSelected;
    }
    
    /**
     * Check if added in selected tag list
     * @param m 
     */
    isSelected(m: Tag) {
        for(let i of this.tagSelected) {
            if(i.tag_uuid == m.tag_uuid)
                return true;
        }
        return false;
    }

    /**
     * close the model
     */
    dismiss() {
        let data = { 'tagSelected': this.tagSelected };
        this._viewCtrl.dismiss(data);
    }
}
