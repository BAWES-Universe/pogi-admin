import { Component } from '@angular/core';
import { IonicPage, NavController  } from 'ionic-angular';

/**
 * Ionic pgae to display http 404 error  
 */
@IonicPage({
  name: 'error-404',
  segment: 'error-404',
  priority: 'low'
})
@Component({
  selector: 'page-error-404',
  templateUrl: 'error-404.html',
})
export class Error404Page {

  constructor(
    public navCtrl: NavController
  ) { }

  /**
   * Open homepage
   */
  home() {
    this.navCtrl.setRoot('view', { segment: 'all' });
  }
}

