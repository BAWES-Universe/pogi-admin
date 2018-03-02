import { Component } from '@angular/core';
import { ViewController, ModalController, LoadingController, AlertController, NavParams } from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Pages
import { QuestionTagPage } from '../question-tag/question-tag';
import { QuestionMajorPage } from '../question-major/question-major';
import { QuestionChoicePage } from '../question-choice/question-choice';
import { QuestionRulePage } from '../question-rule/question-rule';
// Providers
import { QuestionService } from '../../../../providers/logged-in/question.service';
// Models
import { Question } from '../../../../models/question';
import {TagQuestion} from "../../../../models/tag.question";
import {MajorQuestion} from "../../../../models/major.question";
import {QuestionChoice} from "../../../../models/question.choice";
import {Rule} from "../../../../models/rule";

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
        sort_order: [""]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        required: [this.model.question_required],
        common_to_all: [this.model.question_common_to_all],
        type: [this.model.question_type, Validators.required],
        text: [this.model.question_text, Validators.required],
        sort_order: [this.model.question_sort_order]
      });
    }
  }

  /**
   * Add tag to question 
   */
  addTag() {
    let mdl = this._modalCtrl.create(QuestionTagPage);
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
			console.log("Data =>", data);
		});
  }

  /**
   * Remove tag 
   * @param tag_uuid number
   */
  removeTag(tag_uuid: number) {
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
    let mdl = this._modalCtrl.create(QuestionMajorPage);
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
			console.log("Data =>", data);
		});
  }

  /**
   * Remove major 
   * @param major_uuid number
   */
  removeMajor(major_uuid: number) {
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
    let mdl = this._modalCtrl.create(QuestionChoicePage);
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.questionChoice) {

        if(!this.model.questionChoices)
          this.model.questionChoices = [];

        this.model.questionChoices.push(data.questionChoice);
			}
			console.log("Data =>", data);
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
   * Add rule to apply tag to question 
   */
  addRule() {
    let rule = new Rule;
    rule.question_uuid = this.model.question_uuid;

    let mdl = this._modalCtrl.create(QuestionRulePage, { rule: rule });
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.rule) {

        if(!this.model.rules)
          this.model.rules = [];

        this.model.rules.push(data.rule);
			}
			console.log("Data =>", data);
		});
  }

  /**
   * Remove rule by index
   * @param key number
   */
  removeRule(key: number) {
    let rules: Rule[] = [];
    for(let i in this.model.rules) {
      if(parseInt(i) != key)
        rules.push(this.model.rules[i]);
    }
    this.model.rules = rules;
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
