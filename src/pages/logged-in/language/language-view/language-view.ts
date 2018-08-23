import { Component } from '@angular/core';
import {IonicPage, NavParams, LoadingController} from 'ionic-angular';
// Models
import { Language } from '../../../../models/language';
//Services 
import { LanguageService } from '../../../../providers/logged-in/language.service';


@IonicPage({
    name: 'language-view',
    segment: 'language-view/:language_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-language-view',
  templateUrl: 'language-view.html'
})
export class LanguageViewPage {
  
  public language: Language;
  public language_uuid: string; 

  constructor(
    params: NavParams,
    private loadingCtrl: LoadingController,
    private languageService: LanguageService,
  ) {
    this.language = params.get('model');
    this.language_uuid = params.get('language_uuid');
  }

  ionViewDidLoad() {
    if(!this.language)
      this.loadData(); 
  }

  /**
   * Load language detail 
   */
  loadData() {
    let loader = this.loadingCtrl.create(); 
    loader.present(); 

    this.languageService.view(this.language_uuid).subscribe(data => {
      loader.dismissAll();
      this.language = data; 
    },_ => {
      loader.dismissAll();
    });
  }
}
