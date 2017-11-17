import { Component } from '@angular/core';
import { NavParams } from 'ionic-angular';
// Models
import { Question } from '../../../../models/question';

@Component({
  selector: 'page-question-view',
  templateUrl: 'question-view.html'
})
export class QuestionViewPage {
  
  public question: Question;

  constructor(
    params: NavParams
  ) {
    this.question = params.get('model');
  }
}
