import { Component } from '@angular/core';
import { ViewController, LoadingController, AlertController, NavParams } from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { QuestionService } from '../../../../providers/logged-in/question.service';
// Models
import { Question } from '../../../../models/question';
import { TagQuestion } from '../../../../models/tag.question';
import { MajorQuestion } from '../../../../models/major.question';
import { Rule } from '../../../../models/rule';
import { QuestionChoice } from '../../../../models/question.choice';

@Component({
  selector: 'page-question-form',
  templateUrl: 'question-form.html'
})
export class QuestionFormPage {

  public model: Question;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public questionService: QuestionService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.question_id){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        required: [""],
        type: ["", Validators.required],
        text: ["", Validators.required],
        sort_order: [""]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        required: [this.model.question_required],
        type: [this.model.question_type, Validators.required],
        text: [this.model.question_text, Validators.required],
        sort_order: [this.model.question_sort_order]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.question_id = this.model.question_id;
    this.model.question_required = this.form.value.required;
    this.model.question_type = this.form.value.type;
    this.model.question_text = this.form.value.text;
    this.model.question_sort_order = this.form.value.sort_order;
  }

  /**
   * Close the page
   */
  close(){
    let data = { 'refresh': false };
    this._viewCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  save(){
    let loader = this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if(!this.model.question_id){
      // Create
      action = this.questionService.create(this.model);
    }else{
      // Update
      action = this.questionService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if(jsonResponse.operation == "success"){
        // Close the page
        let data = { 'refresh': true,'model':jsonResponse.detail };
        this._viewCtrl.dismiss(data);
      }

      // On Failure
      if (jsonResponse.operation == "error") {
        var html = '';

        for (let i in jsonResponse.message) {
          for (let j of jsonResponse.message[i]) {
             html += j + '<br />';
          }
        }
        
        //failer text
        let prompt = this._alertCtrl.create({
          message: html,
          buttons: ["Ok"]
        });
        prompt.present();
      }
    });
  }
}
