import { Component } from '@angular/core';
import { IonicPage, NavController  } from 'ionic-angular';

/**
 * Ionic page to display http 500 error 
 */
@IonicPage({
  name: 'error-500',
  segment: 'error-500',
  priority: 'low'
})
@Component({
  selector: 'page-error-500',
  templateUrl: 'error-500.html',
})
export class Error500Page {

  constructor(
    public navCtrl: NavController
  ) { }

  /**
   * Open homepage 
   */
  home() {
      this.navCtrl.setRoot('home');
  }
}

