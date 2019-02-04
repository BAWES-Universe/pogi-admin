import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ModalController, LoadingController, AlertController } from '@ionic/angular';
import { CustomValidator } from 'src/app/validators/custom.validator';
import { Router } from '@angular/router';
//services 
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'page-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {

  resetForm: FormGroup;
  submitAttempt: boolean = false;

  constructor(
    private _modalCtrl: ModalController,
    private _fb: FormBuilder,
    private _authService: AuthService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private router: Router
  ) {
    this.resetForm = this._fb.group({
      email: ["", [Validators.required, CustomValidator.emailValidator]],
    });
  }

  ngOnInit() { }

  /**
   * Close page 
   */
  dismiss() {
    this._modalCtrl.dismiss();
  }

  /**
   * Request new password 
   */
  async sendPassword() {
    this.submitAttempt = true;

    if (this.resetForm.valid) {

      let loader = await this._loadingCtrl.create();
      loader.present();

      this._authService.requestResetPassword(this.resetForm.value.email)
        .subscribe(data => {

          loader.dismiss();

          if (data.operation == 'success') {
            this.router.navigate(['update-password']);
          }

          this._alertCtrl.create({
            message: data.message,
            buttons: ['Okay']
          }).then(alert => alert.present());

        });
    } 
    else 
    {
      this._alertCtrl.create({
        message: 'Please enter valid email address',
        buttons: ['Okay']
      }).then(alert => alert.present());
    }
  }
}