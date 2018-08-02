import { Component } from '@angular/core';
import {NavParams, ModalController, AlertController, IonicPage} from 'ionic-angular';
// Models
import { Question } from '../../../../models/question';
import { Rule } from '../../../../models/rule';
//Services
import { QuestionService } from '../../../../providers/logged-in/question.service';

@IonicPage({
    name: 'question-view',
    segment: 'question-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-question-view',
  templateUrl: 'question-view.html'
})
export class QuestionViewPage {
  
  public page: number;
  
  public question: Question;

  public tab: string = 'detail';

  constructor(
    params: NavParams,
    public _modalCtrl: ModalController,
    public _alertCtrl: AlertController,
    public questionService: QuestionService
  ) {
    this.question = params.get('model');
  }
  
  ionViewDidLoad() {
    this.loadAnswers();
  }

  /**
   * Add rule to apply tag to question 
   */
  addRule() {
    let rule = new Rule;
    rule.question_uuid = this.question.question_uuid;

    let mdl = this._modalCtrl.create('question-rule', { 
      rule: rule,
      question: this.question
    });
		mdl.present();
		mdl.onDidDismiss(data => {
    
			if(data && data.rule) {

        if(!this.question.rules)
          this.question.rules = [];

        this.question.rules.push(data.rule);
			}
			console.log("Data =>", data);
		});
  }

  /**
   * Remove rule by index
   */
  removeRule(rule: Rule) {
    this.questionService.deleteRule(rule).subscribe(result => {
      if(result.operation == 'success') {
        this.question.rules = result.rules;
      } else {
        var html = '';

        for (let i in result.message) {
            for (let j of result.message[i]) {
                html += j + '<br />';
            }
        }
        
        let prompt = this._alertCtrl.create({
            message: html,
            buttons: ["Ok"]
        });
        prompt.present();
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

    this.page++;

    this.questionService.listAnswers(this.question.question_uuid, this.page).subscribe(response => {      
      for(let answer of response.json()) {
        this.question.questionAnswers.push(answer);
      }
      infiniteScroll.complete();
    });
  }  
}
