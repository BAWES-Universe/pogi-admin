import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
//models
import { Tag } from 'src/app/models/tag';
//services
import { TagService } from 'src/app/services/logged-in/tag.service';
import { TagFormPage } from '../../tag/tag-form/tag-form.page';


@Component({
    selector: 'app-tag',
    templateUrl: './tag.page.html',
    styleUrls: ['./tag.page.scss'],
})
export class TagPage implements OnInit {

    public tagListData: any[] = [];
    public page: number = 1;
    public totalPage: number = 0;
    public query: string = '';
    public loading: boolean = false;

    constructor(
        public tagService: TagService,
        public _modalCtrl: ModalController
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

        if (this.page == this.totalPage) {
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.tagService.list(this.page, this.query).subscribe(items => {
            for (let item of items.json()) {
                this.tagListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select tag
     * @param tag 
     */
    rowSelected(tag) {
        let data = { 'tag': tag };
        this._modalCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._modalCtrl.dismiss(data);
    }

    /**
     * open tag page
     * @param text
     */
    async showAddTag(text) {
        let mdl = await this._modalCtrl.create({
            component: TagFormPage,
            componentProps: {
                text: text,
                model: new Tag()
            }
        });
        mdl.present();
        mdl.onDidDismiss().then(data => {
            this.loadData('');
        });
    }
}
