import { Component, OnInit } from '@angular/core';
import { ToastController, Events } from '@ionic/angular';
//services
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'no-internet',
  templateUrl: './no-internet.page.html',
  styleUrls: ['./no-internet.page.scss'],
})
export class NoInternetPage implements OnInit {

  handler;
  
  constructor(
    private toastCtrl: ToastController,
    private _events: Events,
    private _auth: AuthService
  ) { 
  }

  ngOnInit() {
  }

  ionViewDidLoad() {
    
    if (navigator.onLine) {
      return this.refresh();
    }

    this.handler = _ => {
      this.refresh();
    };

    window.addEventListener('online',  this.handler);
  }

  ionViewWillLeave() {
    window.removeEventListener('online', this.handler);
  }

  /**
   * Open navigation page to check internet connectivity 
   */
  refresh() {
    this._auth.onlineCheck().then(_ => {
      this._events.publish('internet:online')
      
      this.toastCtrl.create({
        message: 'You are online.',
        duration: 2000
      })
      .then(
        toast => toast.present()
      );
      
    }).catch(_ => {

      this.toastCtrl.create({
        message: 'You are still offline!',
        duration: 2000
      })
      .then(
        toast => toast.present()
      );
    });
  }
} 

