import { Component } from '@angular/core';
import { IonicPage, NavController, Events, ToastController } from 'ionic-angular';
import { AuthService } from '../../../providers/auth.service';

/**
 * Page to display error message for internet connectivity  
 */
@IonicPage({
  name: 'no-internet',
  segment: 'no-internet',
  priority: 'low'
})
@Component({
  selector: 'page-no-internet',
  templateUrl: 'no-internet.html',
})
export class NoInternetPage {

  handler;
  
  constructor(
    public navCtrl: NavController,
    private toastCtrl: ToastController,
    private _events: Events,
    private _auth: AuthService
  ) { 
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
      
      let toast = this.toastCtrl.create({
        message: 'You are online.',
        duration: 3000
      });
      toast.present();
    }).catch(_ => {
      let toast = this.toastCtrl.create({
        message: 'You are still offline!',
        duration: 3000
      });
      toast.present();
    });
  }
} 

