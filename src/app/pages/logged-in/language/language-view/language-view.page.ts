import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// services
import { LanguageService } from 'src/app/services/logged-in/language.service';
// models
import { Language } from 'src/app/models/language';


@Component({
  selector: 'page-language-view',
  templateUrl: './language-view.page.html',
  styleUrls: ['./language-view.page.scss'],
})
export class LanguageViewPage implements OnInit {

  public language: Language;
  public language_uuid: string;
  public loading = false;

  constructor(
    public route: ActivatedRoute,
    public languageService: LanguageService,
  ) {

  }

  ngOnInit() {
  }

  ionViewDidEnter() {
    // this.language = this.route.snapshot.paramMap.get('model');
    this.language_uuid = this.route.snapshot.paramMap.get('language_uuid');

    this.loadData();
  }

  /**
   * Load language detail
   */
  async loadData() {
    this.loading = true;

    this.languageService.view(this.language_uuid).subscribe(data => {
      this.loading = false;

      this.language = data;
    }, _ => {
      this.loading = false;
    });
  }
}
