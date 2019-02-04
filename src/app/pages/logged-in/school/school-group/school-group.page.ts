import { Component, OnInit } from '@angular/core';
import { ToastController, AlertController, LoadingController, ModalController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { SchoolService } from 'src/app/services/logged-in/school.service';
//models
import { School } from 'src/app/models/school';
import { SchoolPage } from '../../filter/school/school.page';


@Component({
    selector: 'page-school-group',
    templateUrl: './school-group.page.html',
    styleUrls: ['./school-group.page.scss'],
})
export class SchoolGroupPage implements OnInit {

    public newSchool: School = new School;
    
    public schools: School[] = [];

    public latestSelected: School[];

    constructor(
        public modalCtrl: ModalController,
        private loadingCtrl: LoadingController,
        public toastCtrl: ToastController,
        public alertCtrl: AlertController,
        private commonService: CommonService,
        public schoolService: SchoolService
    ) {
    }

    ngOnInit() {
    }

    /** 
     * Add School to School group
     */
    async addSchool() {
        let modal = await this.modalCtrl.create({
            component: SchoolPage,
            componentProps: {
                model: new School(),
                data_source: 1//added by users 
            }
        });
        modal.onDidDismiss().then(e => {
            let data = e.data; 

            if (data && data['school']) {
                let exist = false;

                this.schools.forEach((value, index) => {
                    if (value.school_uuid == data['school'].school_uuid) {
                        exist = true;
                    }
                });

                if (!exist) {
                    this.schools.push(data['school']);
                }
            }
        });
        modal.present();
    }

    /** 
     * Select school to merge into
     */
    async pickNewSchool() {
        let modal = await this.modalCtrl.create({
            component: SchoolPage,
            componentProps: {
                model: new School(),
                data_source: 0//added by admin
            }
        });
        modal.onDidDismiss().then(e => {
            let data = e.data; 
            
            if (data && data['school']) {
                this.newSchool = data['school'];
            }
        });
        modal.present();
    }

    /** 
     * Merge schools
     */
    async save() {
        let loader = await this.loadingCtrl.create();
        loader.present();

        this.schoolService.group(this.schools, this.newSchool).subscribe(result => {

            loader.dismiss();

            if (result.operation == 'success') {
                this.toastCtrl.create({
                    message: 'Schools merged successfully',
                    duration: 3000
                }).then(toast => toast.present());

                this.modalCtrl.dismiss({ 'refresh': true });
            }

            if (result.operation == 'error') {
                this.alertCtrl.create({
                    header: 'Error',
                    message: this.commonService.errorMessage(result.message),
                    buttons: ['OK']
                }).then(alert => alert.present());
            }
        });
    }

    /** 
     * Close view 
     */
    close() {
        this.modalCtrl.dismiss()
    }
}
