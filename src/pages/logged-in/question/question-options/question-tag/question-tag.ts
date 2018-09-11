import { Component } from '@angular/core';
import {IonicPage, ModalController, ViewController} from 'ionic-angular';
//Services
import { TagService } from '../../../../../providers/logged-in/tag.service';
import {Tag} from "../../../../../models/tag";

@IonicPage({
    name: 'question-tag',
    segment: 'question-tag',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-question-tag',
  templateUrl: 'question-tag.html'
})
export class QuestionTagPage {

    public tagListData: any[] = [];
    private page: number = 1;
    private totalPage: number = 0;
    private query: string = '';
    public loading:boolean = false;

    constructor(
        private tagService: TagService,
        private _viewCtrl: ViewController,
        private _modalCtrl: ModalController,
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
        this.tagListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load tags
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.tagService.list(this.page, keyword).subscribe(response => {
            this.loading = false;
            this.tagListData = response.json();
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
        this.tagService.list(this.page, this.query).subscribe(items => {
            for(let item of items.json()) {
                this.tagListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select tag
     * @param tag 
     */
    rowSelected(tag) {
        let data = { 'tag': tag };
        this._viewCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }

    /**
     * open tag page
     * @param text
     */
    showAddTag(text) {
        let mdl = this._modalCtrl.create('tag-form', {
            text: text,
            model: new Tag()
        });
        mdl.present();
        mdl.onDidDismiss(data => {
            this.loadData('');
        });
    }
}
