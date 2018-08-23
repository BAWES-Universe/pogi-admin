import { Component } from '@angular/core';
import {NavController, ViewController, LoadingController, AlertController, IonicPage} from 'ionic-angular';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
//Services
import { AuthService } from '../../../providers/auth.service';


@IonicPage({
    name: 'update-password',
    segment: 'update-password',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-update-password',
  templateUrl: 'update-password.html'
})

export class UpdatePasswordPage {

  updatePasswordForm : FormGroup;
  updatePasswordFormData : any;
  submitAttempt :boolean = false;
  
  constructor(
    private _navCtrl: NavController,
    private _viewCtrl : ViewController,
    private _fb: FormBuilder,
    private _authService:AuthService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
    this.updatePasswordForm = this._fb.group({
      token: ["", [Validators.required]],
      newPassword: ["", [Validators.required]],
    });
  }

  /**
   * Dismiss view
   */
  dismiss() {
    this._viewCtrl.dismiss();
  }

  /**
   * Update password 
   */
  updatePassword(){
    this.submitAttempt = true;

    if(this.updatePasswordForm.valid) {

      let loader = this._loadingCtrl.create();
      loader.present();
    
      this._authService.updatePassword(this.updatePasswordForm.value)
      .subscribe(data => {

        loader.dismissAll();
        
        this._navCtrl.popToRoot();

        let alert = this._alertCtrl.create({
            message: data.message,
            buttons: ['Okay']
        });
        alert.present();
      }, 
      err => {
        loader.dismissAll();
      });
    } else {
      let alert = this._alertCtrl.create({
        message: 'Please enter valid token',
        buttons: ['Okay']
      });
      alert.present();
    }
  }
}
