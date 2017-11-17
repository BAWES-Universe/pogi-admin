import { Component } from '@angular/core';
import { NavParams, LoadingController, AlertController,ToastController,ViewController } from 'ionic-angular';
// Models
import { Student} from '../../../../models/student';

// Providers
import { StudentService } from '../../../../providers/logged-in/student.service';

@Component({
  selector: 'page-student-view',
  templateUrl: 'view.html'
})
export class StudentViewPage {
  
  public student: Student;

  constructor(
    params: NavParams,
    public _loadingCtrl : LoadingController,
    public _alertCtrl : AlertController,
    public _toastCtrl : ToastController,
    public _viewCtrl : ViewController,
    public studentService : StudentService
  ) {
    this.student = params.get('model');
  }

    /**
     * change status change
     * @param {number} status
     */
  changeStatus(status:number) {

      let loader = this._loadingCtrl.create();
      loader.present();
      let confirm = this._alertCtrl.create({
          title: 'Change Status?',
          message: 'Are you sure you want to change Student Status?',
          buttons: [
              {
                  text: 'Yes',
                  handler: () => {
                      this.studentService.changeStatus(this.student,status).subscribe(jsonResp => {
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
                              let toast = this._toastCtrl.create({
                                  message: jsonResp.message,
                                  duration: 3000
                              });
                              toast.present();
                          }
                          this.dismiss();
                      });
                  }
              },
              {
                  text: 'No',
                  handler: () => {
                      loader.dismiss();
                      this.dismiss();
                  }
              }
          ]
      });
      confirm.present();
  }

  dismiss()
  {
    this._viewCtrl.dismiss();
  }
}
