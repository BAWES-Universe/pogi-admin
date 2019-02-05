import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, AlertController, ToastController } from '@ionic/angular';
//services
import { EmployerAccessRequestService } from 'src/app/services/logged-in/employer.access.request.service';
//models
import { EmployerAccessRequest } from 'src/app/models/employer.access.request';


@Component({
  selector: 'page-access-request-view',
  templateUrl: './access-request-view.page.html',
  styleUrls: ['./access-request-view.page.scss'],
})
export class AccessRequestViewPage implements OnInit {

  public segment = 'details';

  private request_uuid: string;

  public request: EmployerAccessRequest;

  public loading: boolean;

  constructor(
    private route: ActivatedRoute,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    public employerAccessRequestService: EmployerAccessRequestService
  ) {

  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.request = params.get('model');
    this.request_uuid = this.route.snapshot.paramMap.get('request_uuid');
    this.loadData();
  }

  /**
   * load employer access request 
   */
  loadData() {
    this.loading = true; 

    this.employerAccessRequestService.view(this.request_uuid).subscribe(response => {
      this.loading = false; 

      this.request = response;
    });
  }

  /**
   *
   */
  async approveSave() {
    let alert = await this.alertCtrl.create({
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
              if (response.operation == 'success') {
                this.toastCtrl.create({
                  message: response.message,
                  duration: 3000
                }).then(toast => toast.present());

                this.modalCtrl.dismiss();
              }
            });
          }
        }
      ]
    });
    alert.present();
  }
}
