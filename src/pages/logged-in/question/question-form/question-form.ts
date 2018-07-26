import { Component } from '@angular/core';
import {ViewController, ModalController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { QuestionService } from '../../../../providers/logged-in/question.service';
// Models
import { Question } from '../../../../models/question';
import { TagQuestion } from "../../../../models/tag.question";
import { MajorQuestion } from "../../../../models/major.question";
import { QuestionChoice } from "../../../../models/question.choice";

@IonicPage({
    name: 'question-form',
    segment: 'question-form',
    defaultHistory: [],
    priority: 'low'
})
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
    private _alertCtrl: AlertController,
    private _modalCtrl: ModalController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.question_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        required: [""],
        common_to_all: [false],
        type: ["", Validators.required],
        text: ["", Validators.required],
        text_ar: ["", Validators.required],
        file_maxsize: [""],
        file_extensions: ['pdf,doc,docx,png,jpg'],
        sort_order: [""]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        required: [this.model.question_required],
        common_to_all: [this.model.question_common_to_all],
        type: [this.model.question_type, Validators.required],
        text: [this.model.question_text, Validators.required],
        text_ar: [this.model.question_text_ar, Validators.required],
        file_maxsize: [this.model.question_file_maxsize],
        file_extensions: [this.model.question_file_extensions?this.model.question_file_extensions:'pdf,doc,docx,png,jpg'],
        sort_order: [this.model.question_sort_order]
      });
    }
  }

  /**
   * Add tag to question 
   */
  addTag() {
    let mdl = this._modalCtrl.create('question-tag');
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.tag) {
        let tagQuestion = new TagQuestion;
        tagQuestion.tag_uuid = data.tag.tag_uuid;
        tagQuestion.tag = data.tag;
        
        if(!this.model.tagQuestions)
          this.model.tagQuestions = [];

        this.model.tagQuestions.push(tagQuestion);
			}
		});
  }

  /**
   * Remove tag 
   * @param tag_uuid string
   */
  removeTag(tag_uuid: string) {
    let tagQuestions: TagQuestion[] = [];
    for(let i of this.model.tagQuestions) {
      if(i.tag_uuid != tag_uuid)
        tagQuestions.push(i);
    }
    this.model.tagQuestions = tagQuestions;
  }

  /**
   * Add major to question 
   */
  addMajor() {
    let mdl = this._modalCtrl.create('question-major');
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.major) {
        let majorQuestion = new MajorQuestion;
        majorQuestion.major_uuid = data.major.major_uuid;
        majorQuestion.major = data.major;
        
        if(!this.model.majorQuestions)
          this.model.majorQuestions = [];

        this.model.majorQuestions.push(majorQuestion);
			}
		});
  }

  /**
   * Remove major 
   * @param major_uuid string
   */
  removeMajor(major_uuid: string) {
    let majorQuestions: MajorQuestion[] = [];
    for(let i of this.model.majorQuestions) {
      if(i.major_uuid != major_uuid)
        majorQuestions.push(i);
    }
    this.model.majorQuestions = majorQuestions;
  }
  
  /**
   * Add question choice to question 
   */
  addQuestionChoice() {
    let mdl = this._modalCtrl.create('question-choice');
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.questionChoice) {

        if(!this.model.questionChoices)
          this.model.questionChoices = [];

        this.model.questionChoices.push(data.questionChoice);
			}
		});
  }

  /**
   * Remove question choice by choice index
   * @param key number
   */
  removeQuestionChoice(key: number) {
    let questionChoices: QuestionChoice[] = [];
    for(let i in this.model.questionChoices) {
      if(parseInt(i) != key)
        questionChoices.push(this.model.questionChoices[i]);
    }
    this.model.questionChoices = questionChoices;
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.question_uuid = this.model.question_uuid;
    this.model.question_common_to_all = this.form.value.common_to_all;
    this.model.question_required = this.form.value.required;
    this.model.question_type = this.form.value.type;
    this.model.question_text = this.form.value.text;
    this.model.question_text_ar = this.form.value.text_ar;
    this.model.question_file_maxsize = this.form.value.file_maxsize;
    this.model.question_file_extensions = this.form.value.file_extensions;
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
    
    if(!this.model.question_uuid){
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
        let data = { 'refresh': true, 'model':jsonResponse.detail };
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
