import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AlertController, MenuController, Events } from '@ionic/angular';
//services 
import { CommonService } from 'src/app/services/common.service';
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'page-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  public loginForm: FormGroup;

  // Disable submit button if loading response
  public isLoading = false;

  // Store old username and password to make sure user won't make same mistake twice
  public oldUsernameInput = "";
  public oldPasswordInput = "";

  // Store number of invalid password attempts to suggest reset password
  public _numberOfLoginAttempts = 0;

  constructor(
    public router: Router,
    public _fb: FormBuilder,
    public commonService: CommonService,
    public _auth: AuthService,
    public _alertCtrl: AlertController,
    public menuCtrl: MenuController,
    public _events: Events,
    ){
      // Initialize the Login Form
      this.loginForm = this._fb.group({
        username: ["", [Validators.required]],
        password: ["", Validators.required]
      });
  }

  ngOnInit() {
    this._events.publish('menu:toggle', false );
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
      }
      else if(res.operation == "error")
      {
        this._alertCtrl.create({
          header: 'Unable to Log In',
          message: this.commonService.errorMessage(res.message),
          buttons: ['Ok'],
        }).then(alert => alert.present());
      }

    }, err => {
      this.isLoading = false;

      // Incorrect username or password
      if(err.status == 401){
        this._numberOfLoginAttempts++;

        // Check how many login attempts this user made, offer to reset password
        if(this._numberOfLoginAttempts > 2)
        {
          this._alertCtrl.create({
            header: 'Trouble Logging In?',
            message: "If you've forgotten your password, contact us to have it reset.",
            buttons: ['Ok'],
          }).then(alert => alert.present());
        }
        else
        {
          this._alertCtrl.create({
            header: 'Invalid username or password',
            message: 'The information entered is incorrect. Please try again.',
            buttons: ['Try Again'],
          }).then(alert => alert.present());
        }
      }
      else
      {
        /**
         * Error not accounted for. Show Message
         */
        this._alertCtrl.create({
            header: 'Unable to Log In',
            message: "There seems to be an issue connecting to servers. Please contact us if the issue persists.",
            buttons: ['Ok'],
        }).then(alert => alert.present());
      }
    });
  }

  /**
   * forget password page
   */
  forgetPasswordPage() {
    this.router.navigate(['forgot-password']);
  }
}
