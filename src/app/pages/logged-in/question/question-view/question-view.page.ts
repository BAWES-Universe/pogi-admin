import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
//models
import { Question } from 'src/app/models/question';
import { Rule } from 'src/app/models/rule';
//services 
import { CommonService } from 'src/app/services/common.service';
import { QuestionService } from 'src/app/services/logged-in/question.service';
import { QuestionRulePage } from '../question-rule/question-rule.page';


@Component({
  selector: 'page-question-view',
  templateUrl: './question-view.page.html',
  styleUrls: ['./question-view.page.scss'],
})
export class QuestionViewPage implements OnInit {

  public loading: boolean = false;

  public page: number;

  public question_uuid: string;
  public question: Question;

  public tab: string = 'detail';

  constructor(
    private route: ActivatedRoute,
    public _modalCtrl: ModalController,
    public _alertCtrl: AlertController,
    private commonService: CommonService,
    public questionService: QuestionService
  ) {
  }

  ngOnInit() {
  }

  ionViewDidEnter() {
    //this.question = this.route.snapshot.params.question_uuid;
    this.question_uuid = this.route.snapshot.params.question_uuid;

    if (!this.question) {
      this.loadDetails();
    } else {
      this.loadAnswers();
    }
  }

  /**
   * Load details 
   */
  loadDetails() {
    this.loading = true;

    this.questionService.view(this.question_uuid).subscribe(data => {
      this.loading = false;
      this.question = data;

      this.loadAnswers();
    });
  }

  /**
   * Add rule to apply tag to question 
   */
  async addRule() {
    let rule = new Rule;
    rule.question_uuid = this.question.question_uuid;

    let mdl = await this._modalCtrl.create({
      component: QuestionRulePage,
      componentProps: {
        model: rule,
        question: this.question
      }
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['rule']) {

        if (!this.question.rules)
          this.question.rules = [];

        this.question.rules.push(data['rule']);
      }
    });
  }

  /**
   * Remove rule by index
   */
  removeRule(rule: Rule) {
    this.questionService.deleteRule(rule).subscribe(result => {
      if (result.operation == 'success') {
        this.question.rules = result.rules;
      }
      else {
        this._alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    });
  }

  /**
   * Load answers
   */
  loadAnswers() {
    this.page = 1;

    this.questionService.listAnswers(this.question.question_uuid, this.page).subscribe(response => {
      this.question.questionAnswers = response;
    });
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (!this.question)
      return infiniteScroll.target.complete();

    this.page++;

    this.questionService.listAnswers(this.question.question_uuid, this.page).subscribe(response => {
      for (let answer of response.json()) {
        this.question.questionAnswers.push(answer);
      }
      infiniteScroll.target.complete();
    });
  }
}
