import { Component } from '@angular/core';
import {ModalController, AlertController, ToastController, ViewController} from 'ionic-angular';
// Pages 
import { UniversityPage } from '../../filter/university/university';
// Services 
import { UniversityService } from '../../../../providers/logged-in/university.service';
// Models
import { University } from "../../../../models/university";

@Component({
    selector: 'page-university-group',
    templateUrl: 'group.html'
})
export class UniversityGroupPage {

    public newUniversity: University = new University;
    public universities: University[] = [];
    public latestSelected:University[];
    constructor(
        public modalCtrl: ModalController,
        public viewCtrl: ViewController,
        public toastCtrl: ToastController,
        public alertCtrl: AlertController,
        public universityService: UniversityService
    ) {

    }

    /** 
     * Add university to university group 
     */
    addUniversity() {
        let modal = this.modalCtrl.create(UniversityPage, {
            model: new University()
        });
        modal.onDidDismiss(data => {
            if (data && data.university) {
                let exist = false;
                this.universities.forEach((value, index) => {
                    if (value.university_uuid == data.university.university_uuid) {
                        exist = true;
                    }
                });
                if (!exist) {
                    this.universities.push(data.university);
                }
            }
        });
        modal.present();
    }

    /** 
     * Select university to merge into  
     */
    pickNewUniversity() {
        let modal = this.modalCtrl.create(UniversityPage, {
            model: new University()
        });
        modal.onDidDismiss(data => {
            if (data && data.university) {
                this.newUniversity = data.university;
            }
        });
        modal.present();
    }

    /** 
     * Merge universities  
     */
    save() {
        this.universityService.group(this.universities, this.newUniversity).subscribe(result => {
            if(result.operation == 'success') {
                let toast = this.toastCtrl.create({
                    message: 'User was added successfully',
                    duration: 3000
                });
                toast.present();
                this.viewCtrl.dismiss({ 'refresh': true });
            }

            if(result.operation == 'error') {
                let alert = this.alertCtrl.create({
                    title: 'Error',
                    message: result.message,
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
