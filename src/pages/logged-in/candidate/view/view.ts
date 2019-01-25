import { Component } from '@angular/core';
import { NavParams, LoadingController, AlertController, ToastController, ViewController, IonicPage } from 'ionic-angular';
// Models
import { Candidate } from '../../../../models/candidate';
// Providers
import { CandidateService } from '../../../../providers/logged-in/candidate.service';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'candidate-view',
    segment: 'candidate-view/:candidate_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
    selector: 'page-candidate-view',
    templateUrl: 'view.html'
})
export class CandidateViewPage {

    public segment = 'details';

    public candidate_uuid: string;
    public candidate: Candidate;

    constructor(
        params: NavParams,
        public _loadingCtrl: LoadingController,
        public _alertCtrl: AlertController,
        public _toastCtrl: ToastController,
        public _viewCtrl: ViewController,
        private commonService: CommonService,
        public candidateService: CandidateService
    ) {
        this.candidate = params.get('model');
        this.candidate_uuid = params.get('candidate_uuid');

        if(!this.candidate) {
            this.loadData();
        }else{
            console.log('last_active-> '+JSON.stringify(this.candidate));
        }
    }

    /**
     * load candidate details 
     */
    loadData() {
        let loader = this._loadingCtrl.create();
        loader.present();

        let candidate = new Candidate;
        candidate.candidate_uuid = this.candidate_uuid;

        this.candidateService.detail(candidate).subscribe(data => {

            this.candidate = data; 
            console.log('last_active-> '+JSON.stringify(this.candidate));
            
        },error1 => {},
            ()=>{
            loader.dismissAll();
        })
    }

    /**
     * change status change
     * @param {number} status
     */
    changeStatus(status: number) {

        let loader = this._loadingCtrl.create();
        loader.present();

        let confirm = this._alertCtrl.create({
            title: 'Change Status?',
            message: 'Are you sure you want to change Candidate Status?',
            buttons: [
                {
                    text: 'Yes',
                    handler: () => {
                        this.candidateService.changeStatus(this.candidate, status).subscribe(jsonResp => {

                            if (jsonResp.operation == 'error') {
                                let alert = this._alertCtrl.create({
                                    title: 'Error!',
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
                            this.dismiss();
                        },
                            error1 => {},
                            ()=>{ loader.dismissAll();}
                            );
                    }
                },
                {
                    text: 'No',
                    handler: () => {
                        loader.dismissAll();
                        this.dismiss();
                    }
                }
            ]
        });
        confirm.present();
    }

    dismiss() {
        this._viewCtrl.dismiss();
    }
}
