import { Component } from '@angular/core';
import {IonicPage, NavController, NavParams, AlertController, ToastController, ViewController} from 'ionic-angular';
// Services
import { EmployerAccessRequest } from "../../../../models/employer.access.request";
import { EmployerAccessRequestService } from "../../../../providers/logged-in/employer.access.request.service";


@IonicPage({
  name: 'employer-access-request-view',
  segment: 'employer-access-request-view/:employer_uuid',
  defaultHistory: [],
  priority: 'low'
})
@Component({
  selector: 'page-employer-access-request-view',
  templateUrl: 'access-request-view.html'
})
export class EmployerAccessRequestViewPage {

  public segment = 'details';

  public request : EmployerAccessRequest;
  public loading: boolean;

  constructor(
    params: NavParams,
    public viewCtrl: ViewController,
    public navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    public employerAccessRequestService: EmployerAccessRequestService
  ) {
    this.request = params.get('model');
  }

    /**
     *
     */
  approveSave() {
    let alert = this.alertCtrl.create({
      title: 'Approve Access Request?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: data => {
            console.log('Cancel clicked');
          }
        },
        {
          text: 'Yes',
          handler: data => {
              this.employerAccessRequestService.approve(this.request).subscribe(response => {
                  if (response.operation == 'success') {
                  this.toastCtrl.create({
                      message: response.message,
                      duration: 3000
                  }).present();
                  this.viewCtrl.dismiss();
              }});
          }
        }
      ]
    });
    alert.present();
  }
}
