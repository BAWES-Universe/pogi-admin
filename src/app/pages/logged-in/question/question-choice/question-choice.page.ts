import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ModalController } from '@ionic/angular';
//models
import { QuestionChoice } from 'src/app/models/question.choice';


@Component({
  selector: 'page-question-choice',
  templateUrl: './question-choice.page.html',
  styleUrls: ['./question-choice.page.scss'],
})
export class QuestionChoicePage implements OnInit {

  public model: QuestionChoice;

  public form: FormGroup;

  constructor(
    public _fb: FormBuilder,
    public modalCtrl: ModalController
  ) {

  }

  ngOnInit() {
    this.model = new QuestionChoice;

    this.form = this._fb.group({
      value: ['', Validators.required],
      value_ar: ['', Validators.required],
      sort_order: ['']
    });
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.question_choice_value = this.form.value.value;
    this.model.question_choice_value_ar = this.form.value.value_ar;
    this.model.question_choice_sort_order = this.form.value.sort_order;
  }

  /**
   * Save form
   * @param major
   */
  save() {
    this.updateModelDataFromForm();

    let data = { 'questionChoice': this.model };
    this.modalCtrl.dismiss(data);
  }

  /**
   * close the model
   */
  dismiss() {
    let data = {};
    this.modalCtrl.dismiss(data);
  }
}
