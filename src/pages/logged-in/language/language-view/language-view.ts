import { Component } from '@angular/core';
import {IonicPage, NavParams} from 'ionic-angular';
// Models
import { Language } from '../../../../models/language';

@IonicPage({
    name: 'language-view',
    segment: 'language-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-language-view',
  templateUrl: 'language-view.html'
})
export class LanguageViewPage {
  
  public language: Language;

  constructor(
    params: NavParams
  ) {
    this.language = params.get('model');
  }
}
