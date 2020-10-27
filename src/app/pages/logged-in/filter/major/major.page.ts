import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
//services
import { MajorService } from 'src/app/services/logged-in/major.service';


@Component({
  selector: 'app-major',
  templateUrl: './major.page.html',
  styleUrls: ['./major.page.scss'],
})
export class MajorPage implements OnInit {

    public majorListData: any[] = [];
    
    public page: number = 1;
    
    public totalPage: number = 0;
    
    public query: string = '';

    public loading:boolean = false;

    constructor(
        public majorService: MajorService,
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
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count')); 
		});
	}
    
    /*
     * Method perform infinite scroll which 
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {

        if(this.page == this.totalPage)
        {
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.majorService.list(this.page, { keyword: this.query }).subscribe(items => {
            for(let item of items.json()) {
                this.majorListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select major
     * @param major 
     */
    rowSelected(major) {
        let data = { 'major': major };
        this._modalCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._modalCtrl.dismiss(data);
    }
}
