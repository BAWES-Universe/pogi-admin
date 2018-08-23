import { Component } from '@angular/core';
import { IonicPage, NavParams, LoadingController } from 'ionic-angular';
// Models
import { Conclusion } from '../../../../models/conclusion';
// Services 
import { ConclusionService } from '../../../../providers/logged-in/conclusion.service';

@IonicPage({
    name: 'conclusion-view',
    segment: 'conclusion-view/:conclusion_uuid',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-conclusion-view',
    templateUrl: 'conclusion-view.html'
})
export class ConclusionViewPage {

    public conclusion_uuid: string;
    public conclusion: Conclusion;

    constructor(
        params: NavParams,
        private _loadingCtrl: LoadingController,
        private conclusionService: ConclusionService
    ) {
        this.conclusion_uuid = params.get('conclusion_uuid');
        this.conclusion = params.get('model');

        if(!this.conclusion) {
            this.loadData();
        }
    }

    /**
     * Load conclustion data 
     */
    loadData() {
        let loader = this._loadingCtrl.create();
        loader.present();

        this.conclusionService.view(this.conclusion_uuid).subscribe(data => {
            this.conclusion = data; 
        },
            error1 => {},
            ()=>{
            loader.dismissAll();
        });
    }
}
