import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Major } from 'src/app/models/major';
import { Tag } from 'src/app/models/tag';
import { Question } from 'src/app/models/question';
//services
import { CommonService } from 'src/app/services/common.service';
import { QuestionService } from 'src/app/services/logged-in/question.service';
//pages
import { QuestionFormPage } from '../question-form/question-form.page';
import { QuestionMajorPage } from '../question-options/question-major/question-major.page';
import { QuestionTagPage } from '../question-options/question-tag/question-tag.page';


@Component({
  selector: 'page-question-list',
  templateUrl: './question-list.page.html',
  styleUrls: ['./question-list.page.scss'],
})
@PreLoad('QuestionViewPage')
export class QuestionListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;
  public questions: Question[];

  //filter variable
  public major: Major = new Major;
  public tag: Tag = new Tag;

  constructor(
    public router: Router,
    public commonService: CommonService,
    public questionService: QuestionService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  /**
   * load question list
   * @param page 
   */
  loadData(page: number) {
    // Load list of question
    this.loading = true;

    let urlParams = this.urlParams();

    this.questionService.list(page, urlParams).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.questions = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    let urlParams = this.urlParams();

    this.questionService.list(this.currentPage, urlParams).subscribe(response => {
      for (let question of response.json()) {
        this.questions.push(question);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['question-view', model.question_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: QuestionFormPage,
      componentProps: {
        model: new Question
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.questions = [];
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit question 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: QuestionFormPage,
      componentProps: {
        model: model,
        question_uuid: model.question_uuid
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.questions = [];
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete question
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Question?',
      message: 'Are you sure you want to delete this Question?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on delete confirmed
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.questionService.delete(model.question_uuid).subscribe(jsonResp => {

      loader.dismiss();

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());

        this.questions = [];
        this.loadData(1);//load first page
      }
    });
  }

  /**
   * Return url string to filter list
   */
  urlParams() {
    let urlParams = '';

    if (this.major && this.major.major_uuid)
      urlParams += '&major_uuid=' + this.major.major_uuid;

    if (this.tag && this.tag.tag_uuid)
      urlParams += '&tag_uuid=' + this.tag.tag_uuid;

    return urlParams;
  }

  /**
   * Reset question filter 
   */
  resetFilter() {
    this.major.major_uuid = null;
    this.major.major_name_en = null;
    this.tag.tag_uuid = null;
    this.tag.tag_name_en = null;

    this.questions = [];
    this.loadData(1);//reload all result
  }

  /**
   * Select major to filter 
   */
  async selectMajor() {
    let mdl = await this._modalCtrl.create({
      component: QuestionMajorPage,
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['major']) {
        this.major = data['major'];
      }
    });
  }

  /**
   * Select tag to filter
   */
  async selectTag() {
    let mdl = await this._modalCtrl.create({
      component: QuestionTagPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['tag']) {
        this.tag = data['tag'];
      }
    });
  }
}