import { Component } from '@angular/core';
import { IonicPage, NavParams, ViewController } from 'ionic-angular';


/**
 * Popup to select gender 
 */
@IonicPage({
    name: 'gender',
    segment: 'gender',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-gender',
  templateUrl: 'gender.html'
})
export class GenderPage {

    public gender;

    constructor(
        public navParams: NavParams,
        private _viewCtrl: ViewController,
    ) {
        this.gender = this.navParams.get('gender');
    }
    
    /**
     * close the model
     */
    dismiss() {
        let data = { 'gender': this.gender };
        this._viewCtrl.dismiss(data);
    }
}
