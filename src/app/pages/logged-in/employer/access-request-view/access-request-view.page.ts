import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, AlertController, ToastController, LoadingController, NavController } from '@ionic/angular';
// services
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';
import { EmployerAccessRequestService } from 'src/app/services/logged-in/employer.access.request.service';
// models
import { EmployerAccessRequest } from 'src/app/models/employer.access.request';


@Component({
    selector: 'page-access-request-view',
    templateUrl: './access-request-view.page.html',
    styleUrls: ['./access-request-view.page.scss'],
})
export class AccessRequestViewPage implements OnInit {

    public segment = 'details';

    public request_uuid: string;

    public request: EmployerAccessRequest;

    public loading: any;

    constructor(
        public route: ActivatedRoute,
        public modalCtrl: ModalController,
        public alertCtrl: AlertController,
        public toastCtrl: ToastController,
        public imageErrorService: ImageErrorService,
        public employerAccessRequestService: EmployerAccessRequestService,
        public _loadingCtrl: LoadingController,
        public _nav: NavController
    ) {

    }

    ngOnInit() { }

    ionViewDidEnter() {
        // this.request = params.get('model');
        this.request_uuid = this.route.snapshot.paramMap.get('request_uuid');
        this.loadData();
    }

    /**
     * load employer access request
     */
    async loadData() {
        this.loading = await this._loadingCtrl.create();
        this.loading.present();

        this.employerAccessRequestService.view(this.request_uuid).subscribe(response => {
            this.request = response;
        }, error => { },
            () => {
                this.loading.dismiss();
            });
    }

    /**
     *
     */
    async approveSave() {
        const alert = await this.alertCtrl.create({
            header: 'Approve Access Request?',
            buttons: [
                {
                    text: 'Cancel',
                    role: 'cancel',
                },
                {
                    text: 'Yes',
                    handler: data => {
                        this.employerAccessRequestService.approve(this.request).subscribe(response => {
                            if (response.operation === 'success') {
                                this.toastCtrl.create({
                                    message: response.message,
                                    duration: 3000
                                }).then(toast => toast.present());
                                this._nav.navigateBack(['access-request-list']);
                            }
                        });
                    }
                }
            ]
        });
        alert.present();
    }

    /**
     * log image load error in backend 
     * @param employer 
     */
    onImageLoadError(employer) {

        this.imageErrorService.create(
            employer.employer_uuid,
            employer.employer_logo,
            'employer'
        );

        employer.employer_logo = null;
    }
}
