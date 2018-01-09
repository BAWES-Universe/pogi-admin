import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Language } from '../../../../models/language';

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
