import { Component, OnInit } from '@angular/core';
import { ModalController, LoadingController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
//services
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'page-update-password',
  templateUrl: './update-password.page.html',
  styleUrls: ['./update-password.page.scss'],
})
export class UpdatePasswordPage implements OnInit {

  updatePasswordForm: FormGroup;
  updatePasswordFormData: any;
  submitAttempt: boolean = false;

  constructor(
    public router: Router,
    public _modalCtrl: ModalController,
    public _fb: FormBuilder,
    public _authService: AuthService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController
  ) {
    this.updatePasswordForm = this._fb.group({
      token: ["", [Validators.required]],
      newPassword: ["", [Validators.required]],
    });
  }

  ngOnInit() {
  }

  /**
   * Dismiss view
   */
  dismiss() {
    this._modalCtrl.dismiss();
  }

  /**
   * Update password 
   */
  async updatePassword() {
    this.submitAttempt = true;

    if (this.updatePasswordForm.valid) {

      let loader = await this._loadingCtrl.create();
      loader.present();

      this._authService.updatePassword(this.updatePasswordForm.value)
        .subscribe(data => {

          loader.dismiss();

          this.router.navigate(['home']);

          this._alertCtrl.create({
            message: data.message,
            buttons: ['Okay']
          }).then(alert => alert.present());
        }, err => {
            loader.dismiss();
        });
    } 
    else 
    {
      this._alertCtrl.create({
        message: 'Please enter valid token',
        buttons: ['Okay']
      }).then(alert => alert.present());
    }
  }
}
