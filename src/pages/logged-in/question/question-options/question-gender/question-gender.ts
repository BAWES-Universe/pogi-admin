import { Component } from '@angular/core';
import {IonicPage, ViewController} from 'ionic-angular';

@IonicPage({
    name: 'question-gender',
    segment: 'question-gender',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-question-gender',
    templateUrl: 'question-gender.html'
})
export class QuestionGenderPage {

    constructor(
        private _viewCtrl: ViewController,
    ) {
    }

    ionViewDidEnter() {
    }

    /**
     *
     * @param id
     * @param gender
     */
    rowSelected(id,gender) {
        let data = { 'id': id,'gender_title':gender };
        this._viewCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}
