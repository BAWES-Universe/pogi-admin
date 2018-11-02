import { Component } from '@angular/core';
import {ModalController, AlertController, ToastController, ViewController, IonicPage, LoadingController} from 'ionic-angular';
// Services
import { SchoolService } from '../../../../providers/logged-in/school.service';
// Models
import { School } from "../../../../models/school";
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'school-group',
    segment: 'school-group',
    defaultHistory: [],
    priority: 'low'
})
@Component({
    selector: 'page-school-group',
    templateUrl: 'group.html'
})
export class SchoolGroupPage {

    public newSchool: School = new School;
    public schools: School[] = [];
    public latestSelected: School[];

    constructor(
        public modalCtrl: ModalController,
        private loadingCtrl: LoadingController,
        public viewCtrl: ViewController,
        public toastCtrl: ToastController,
        public alertCtrl: AlertController,
        private commonService: CommonService,
        public schoolService: SchoolService
    ) {

    }

    /** 
     * Add School to School group
     */
    addSchool() {
        let modal = this.modalCtrl.create('school', {
            model: new School(),
            data_source: 1//added by users 
        });
        modal.onDidDismiss(data => {
            if (data && data.school) {
                let exist = false;
                this.schools.forEach((value, index) => {
                    if (value.school_uuid == data.school.school_uuid) {
                        exist = true;
                    }
                });
                if (!exist) {
                    this.schools.push(data.school);
                }
            }
        });
        modal.present();
    }

    /** 
     * Select school to merge into
     */
    pickNewSchool() {
        let modal = this.modalCtrl.create('school', {
            model: new School(),
            data_source: 0//added by admin
        });
        modal.onDidDismiss(data => {
            if (data && data.school) {
                this.newSchool = data.school;
            }
        });
        modal.present();
    }

    /** 
     * Merge schools
     */
    save() {
        let loader = this.loadingCtrl.create(); 
        loader.present(); 

        this.schoolService.group(this.schools, this.newSchool).subscribe(result => {
           
            loader.dismiss(); 

            if(result.operation == 'success') {
                let toast = this.toastCtrl.create({
                    message: 'Schools merged successfully',
                    duration: 3000
                });
                toast.present();
                this.viewCtrl.dismiss({ 'refresh': true });
            }

            if(result.operation == 'error') {
                let alert = this.alertCtrl.create({
                    title: 'Error',
                    message: this.commonService.errorMessage(result.message),
                    buttons: ['OK']
                });
                alert.present();
            }
        });
    }

    /** 
     * Close view 
     */
    close() {   
        this.viewCtrl.dismiss()
    }
}
