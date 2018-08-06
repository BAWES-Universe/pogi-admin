import { Component } from '@angular/core';
import { IonicPage, NavController } from 'ionic-angular';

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

  constructor(
    public navCtrl: NavController
  ) { }

  /**
   * Open navigation page to check internet connectivity 
   */
  refresh() {
    this.navCtrl.setRoot('home');
  }
} 

