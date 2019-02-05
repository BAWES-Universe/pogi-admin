import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
//services 
import { LanguageService } from 'src/app/services/logged-in/language.service';
//models
import { Language } from 'src/app/models/language';


@Component({
  selector: 'page-language-view',
  templateUrl: './language-view.page.html',
  styleUrls: ['./language-view.page.scss'],
})
export class LanguageViewPage implements OnInit {

  public language: Language;
  public language_uuid: string;

  constructor(
    private route: ActivatedRoute,
    private loadingCtrl: LoadingController,
    private languageService: LanguageService,
  ) {

  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.language = this.route.snapshot.paramMap.get('model');
    this.language_uuid = this.route.snapshot.paramMap.get('language_uuid');

    this.loadData();
  }

  /**
   * Load language detail 
   */
  async loadData() {
    let loader = await this.loadingCtrl.create();
    loader.present();

    this.languageService.view(this.language_uuid).subscribe(data => {
      loader.dismiss();

      this.language = data;
    }, _ => {
      loader.dismiss();
    });
  }
}
