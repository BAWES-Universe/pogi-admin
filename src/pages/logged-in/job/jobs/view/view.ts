import { Component} from '@angular/core';
import { NavParams, LoadingController, AlertController,ViewController  } from 'ionic-angular';

// Models
import { Job } from '../../../../../models/job';

// Providers
import { JobService } from '../../../../../providers/logged-in/job.service';
import { PaymentService } from '../../../../../providers/logged-in/payment.service';


@Component({
  selector: 'page-job-view',
  templateUrl: 'view.html'
})
export class JobViewPage {
  
  public job: Job;

  constructor(
    private params: NavParams,
    private _jobService :JobService,
    private _loadingCtrl : LoadingController,
    private _alertCtrl : AlertController,
    private _viewCtrl: ViewController,
    private paymentService: PaymentService
  ) {
    this.job = params.get('model');
  }
  
  closeJob (job:Job){

      let loader = this._loadingCtrl.create();
      loader.present();
      let confirm = this._alertCtrl.create({
          title: 'Close Job?',
          message: 'Are you sure you want to Close this job?',
          buttons: [
              {
                  text: 'Yes',
                  handler: () => {
                      this._jobService.changeStatus(this.job,2).subscribe(jsonResp => {
                          loader.dismiss();

                          if (jsonResp.operation == 'error') {
                              let alert = this._alertCtrl.create({
                                  title: 'Error!',
                                  subTitle: jsonResp.message,
                                  buttons: ['OK']
                              });
                              alert.present();
                          }

                          if (jsonResp.operation == 'success') {
                              this._alertCtrl.create({
                                  title: 'Error!',
                                  subTitle: jsonResp.message,
                                  buttons: ['OK']
                              }).present();
                          }
                          this.dismiss();
                      });
                  }
              },
              {
                  text: 'No',
                  handler: () => {
                      loader.dismiss();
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
