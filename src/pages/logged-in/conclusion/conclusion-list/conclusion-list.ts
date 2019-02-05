
import { Component } from '@angular/core';
import { IonicPage, NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Providers
import { ConclusionService } from '../../../../providers/logged-in/conclusion.service';
// Models
import { Conclusion } from '../../../../models/conclusion';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'conclusion-list',
    segment: 'conclusion-list',
    defaultHistory: [],
    priority: 'low'
})
@Component({
    selector: 'page-conclusion-list',
    templateUrl: 'conclusion-list.html'
})
export class ConclusionListPage {

    public currentPage = 1;
    public totalPage = 0;
    public loading: boolean = false;

    public conclusions: Conclusion[];

    private keyword;

    constructor(
        public navCtrl: NavController,
        private _loadingCtrl: LoadingController,
        private _alertCtrl: AlertController,
        private _toastCtrl: ToastController,
        public _modalCtrl: ModalController,
        private commonService: CommonService,
        public conclusionService: ConclusionService
    ) { }

    ionViewDidLoad() {
        this.loadData(this.currentPage);
    }

    /**
     * On search 
     * @param ev 
     */
    onSearchInput(ev: any) {
        this.conclusions = [];
        this.loadData(1);
    }

    /**
     * load conclusion list
     * @param page 
     */
    loadData(page: number) {
        // Load list of conclusion
        this.loading = true;
        this.conclusions = [];

        this.conclusionService.list(page, this.keyword).subscribe(response => {
            this.loading = false;
            this.conclusions = response.json();
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
        },
        _ => {
            this.loading = false;
        });
    }

    /**
     * Infinite scroll functionality
     * @param infiniteScroll 
     */
    doInfinite(infiniteScroll) {

        if (this.currentPage == this.totalPage) {
            return infiniteScroll.complete();
        }

        this.currentPage++;

        this.conclusionService.list(this.currentPage, this.keyword).subscribe(response => {
            for (let conclusion of response.json()) {
                this.conclusions.push(conclusion);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Open popup modal to add new conclusion 
     */
    create() {
        let modal = this._modalCtrl.create('conclusion-form', {
            model: new Conclusion()
        });
        // Refresh List if required
        modal.onDidDismiss(data => {
            if (data) {
                if (data.refresh) {
                    this.loadData(1);//load first page
                }
            }
        });
        modal.present();
    }

    /**
     * Edit conclusion 
     * @param model 
     */
    edit(model) {
        let modal = this._modalCtrl.create('conclusion-form', {
            model: model
        });
        // Refresh List if required
        modal.onDidDismiss(data => {
            if (data) {
                if (data.refresh) {
                    this.loadData(1);//load first page
                }
            }
        });
        modal.present();
    }

    /**
     * Delete conclusion
     * @param model 
     */
    delete(model) {
        let loader = this._loadingCtrl.create();
        loader.present();
        let confirm = this._alertCtrl.create({
            title: 'Delete Conclusion?',
            message: 'Are you sure you want to delete this Conclusion?',
            buttons: [
                {
                    text: 'Yes',
                    handler: () => {
                        this.conclusionService.delete(model.conclusion_uuid).subscribe(jsonResp => {

                            if (jsonResp.operation == 'error') {
                                let alert = this._alertCtrl.create({
                                    title: 'Deletion Error!',
                                    message: this.commonService.errorMessage(jsonResp.message),
                                    buttons: ['OK']
                                });
                                alert.present();
                            }

                            if (jsonResp.operation == 'success') {
                                let toast = this._toastCtrl.create({
                                    message: jsonResp.message,
                                    duration: 3000
                                });
                                toast.present();
                            }
                            this.loadData(1);//load first page
                        },error1 => {},
                            ()=>{loader.dismissAll();}
                            );
                    }
                },
                {
                    text: 'No',
                    handler: () => {
                        this.loadData(1);//load first page
                        loader.dismissAll();
                    }
                }
            ]
        });
        confirm.present();
    }

    /**
     * When its selected
     */
    rowSelected(model) {
        // Load Detail Page
        this.navCtrl.push('conclusion-view', {
            'model': model,
            'conclusion_uuid': model.conclusion_uuid
        });
    }
}
