// Core
import { Component} from '@angular/core';
import { IonicPage,NavController, AlertController,MenuController } from 'ionic-angular';
// Services
import { AuthService } from '../../../providers/auth.service';

// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonService } from '../../../providers/common.service';

/*
  Login Page
*/

@IonicPage({
    name: 'login',
    segment: 'login',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-login',
  templateUrl: 'login.html'
})
export class LoginPage {

  public loginForm: FormGroup;

  // Disable submit button if loading response
  public isLoading = false;

  // Store old username and password to make sure user won't make same mistake twice
  public oldUsernameInput = "";
  public oldPasswordInput = "";

  // Store number of invalid password attempts to suggest reset password
  private _numberOfLoginAttempts = 0;

  constructor(
    public navCtrl: NavController,
    private _fb: FormBuilder,
    private commonService: CommonService,
    private _auth: AuthService,
    private _alertCtrl: AlertController,
    private menuCtrl: MenuController,
    ){
      // Initialize the Login Form
      this.loginForm = this._fb.group({
        username: ["", [Validators.required]],
        password: ["", Validators.required]
      });
      
  }

  ionViewDidEnter() {
    this.menuCtrl.enable(false);
  }
  /**
   * Attempts to login with the provided username and password
   */
  onSubmit(){
    this.isLoading = true;

    const username = this.oldUsernameInput = this.loginForm.value.username;
    const password = this.oldPasswordInput = this.loginForm.value.password;

    this._auth.basicAuth(username, password).subscribe(res => {
      this.isLoading = false;

      if(res.operation == "success"){
        // Successfully logged in, set the access token within AuthService
        this._auth.setAccessToken(res.token);
      }else if(res.operation == "error"){
        let alert = this._alertCtrl.create({
          title: 'Unable to Log In',
          message: this.commonService.errorMessage(res.message),
          buttons: ['Ok'],
        });
        alert.present();
      }

    }, err => {
      this.isLoading = false;

      // Incorrect username or password
      if(err.status == 401){
        this._numberOfLoginAttempts++;

        // Check how many login attempts this user made, offer to reset password
        if(this._numberOfLoginAttempts > 2){
          let alert = this._alertCtrl.create({
            title: 'Trouble Logging In?',
            message: "If you've forgotten your password, contact us to have it reset.",
            buttons: ['Ok'],
          });
          alert.present();
        }
        else{
          let alert = this._alertCtrl.create({
            title: 'Invalid username or password',
            message: 'The information entered is incorrect. Please try again.',
            buttons: ['Try Again'],
          });
          alert.present();
        }
      }else{
        /**
         * Error not accounted for. Show Message
         */
        let alert = this._alertCtrl.create({
            title: 'Unable to Log In',
            message: "There seems to be an issue connecting to servers. Please contact us if the issue persists.",
            buttons: ['Ok'],
        });
        alert.present();
      }
    });
  }

  /**
   * forget password page
   */
  forgetPasswordPage() {
   this.navCtrl.push('forgot-password');
  }
}
