import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { QuestionViewPage } from '../question-view/question-view';
import { QuestionFormPage } from '../question-form/question-form';
import { QuestionMajorPage } from '../question-major/question-major';
import { QuestionTagPage } from '../question-tag/question-tag';
// Providers
import { QuestionService } from '../../../../providers/logged-in/question.service';
// Models
import { Question } from '../../../../models/question';
import { Major } from '../../../../models/major';
import { Tag } from '../../../../models/tag';

@Component({
  selector: 'page-question-list',
  templateUrl: 'question-list.html'
})
export class QuestionListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading : boolean = false;
  public questions: Question[];

  //filter variable
  public major: Major = new Major;
  public tag: Tag = new Tag;

  constructor(
    public navCtrl: NavController,
    public questionService: QuestionService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load question list
   * @param page 
   */
  loadData(page: number) {
    // Load list of question
    this.loading= true;

    let urlParams = this.urlParams();

    this.questionService.list(page, urlParams).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count'); 
      this.questions = response.json();
    },
    error => {},
    () => {this.loading= false;;}
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    

    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }

    this.currentPage++;

    let urlParams = this.urlParams();
    
    this.questionService.list(this.currentPage, urlParams).subscribe(response => {      
      for(let question of response.json()) {
        this.questions.push(question);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(QuestionViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(QuestionFormPage, {
      model: new Question()
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Edit question 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(QuestionFormPage, {
      model: model
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Delete question
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Question?',
      message: 'Are you sure you want to delete this Question?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.questionService.delete(model.question_uuid).subscribe(jsonResp => {
              loader.dismiss();

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  subTitle: jsonResp.message,
                  buttons: ['OK']
                });
                alert.present();
              }

              if (jsonResp.operation == 'success') {
                let toast = this._toastCtrl.create({
                  message: jsonResp.message,
                  duration: 3000
                });
                toast.present();
              }
              this.loadData(1);//load first page
            });
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData(1);//load first page
            loader.dismiss();
          }
        }
      ]
    });
    confirm.present();
  }

  /**
   * Return url string to filter list
   */
  urlParams() {
    let urlParams = '';
    
    if(this.major && this.major.major_uuid)
      urlParams += '&major_uuid=' + this.major.major_uuid;
      
    if(this.tag && this.tag.tag_uuid)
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
    this.loadData(1);//reload all result
  }

  /**
   * Select major to filter 
   */
  selectMajor() {
    let mdl = this._modalCtrl.create(QuestionMajorPage);
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.major) {
        this.major = data.major;
			}
			console.log("Data =>", data);
		});
  }

  /**
   * Select tag to filter
   */
  selectTag() {
    let mdl = this._modalCtrl.create(QuestionTagPage);
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.tag) {
        this.tag = data.tag;
			}
			console.log("Data =>", data);
		});
  }
}
