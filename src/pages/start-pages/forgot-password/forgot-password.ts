import { Component } from '@angular/core';
import { NavController, ViewController, LoadingController, AlertController } from 'ionic-angular';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
//Services
import { AuthService } from '../../../providers/auth.service';
//Validators
import { CustomValidator } from '../../../validators/custom.validator';
//page
import { UpdatePasswordPage } from '../update-password/update-password'
@Component({
  selector: 'page-forgot-password',
  templateUrl: 'forgot-password.html'
})
export class ForgotPasswordPage {

  resetForm : FormGroup;
  submitAttempt :boolean = false;

  constructor(
    private _navCtrl: NavController,
    private _viewCtrl : ViewController,
    private _fb: FormBuilder,
    private _authService:AuthService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
    this.resetForm = this._fb.group({
      email: ["", [Validators.required, CustomValidator.emailValidator]],
    });
  }

  /**
   * Close page 
   */
  dismiss() {
    this._viewCtrl.dismiss();
  }

  /**
   * Request new password 
   */
  sendPassword(){
    this.submitAttempt = true;

    if(this.resetForm.valid) {

      let loader = this._loadingCtrl.create();
      loader.present();
    
      this._authService.requestResetPassword(this.resetForm.value.email)
      .subscribe(data => {

        loader.dismiss();
        
        if (data.operation == 'success') {
          this._navCtrl.push(UpdatePasswordPage);
        }

        let alert = this._alertCtrl.create({
            message: data.message,
            buttons: ['Okay']
        });
        alert.present();

      });
    } else {
      let alert = this._alertCtrl.create({
        message: 'Please enter valid email address',
        buttons: ['Okay']
      });
      alert.present();
    }
  }
}
