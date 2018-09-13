import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers

import { BenefitSuggestionService } from '../../../../providers/logged-in/benefit.suggestion.service';
// Models
import { BenefitSuggestion } from '../../../../models/benefit.suggestion';

@IonicPage({
    name: 'benefit-suggestion-form',
    segment: 'benefit-suggestion-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-benefit-suggestion-form',
  templateUrl: 'form.html'
})
export class BenefitSuggestionFormPage {

  public model: BenefitSuggestion;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public benefitService: BenefitSuggestionService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.benefit_suggestion_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.benefit_name, Validators.required],
        name_ar: [this.model.benefit_name_ar, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.benefit_name  = this.form.value.name_en;
    this.model.benefit_name_ar = this.form.value.name_ar;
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
    if(!this.model.benefit_suggestion_uuid){
      // Create
      action = this.benefitService.create(this.model);
    }else{
      // Update
      action = this.benefitService.update(this.model);
    }

    action.subscribe(jsonResponse => {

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
    },error=>{},()=>{loader.dismissAll();});
  }
}
