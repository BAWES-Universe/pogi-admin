import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { IndustryService } from '../../../../providers/logged-in/industry.service';
// Models
import { Industry } from '../../../../models/industry';

@IonicPage({
    name: 'industry-form',
    segment: 'industry-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-industry-form',
  templateUrl: 'industry-form.html'
})
export class IndustryFormPage {

  public model: Industry;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public industryService: IndustryService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.industry_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        icon: ["", Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.industry_name_en, Validators.required],
        name_ar: [this.model.industry_name_en, Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.industry_name_en = this.form.value.name_en;
    this.model.industry_name_ar = this.form.value.name_ar;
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
    if(!this.model.industry_uuid){
      // Create
      action = this.industryService.create(this.model);
    }else{
      // Update
      action = this.industryService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismissAll();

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
        },
        error1 => {},
        ()=>{loader.dismissAll();}
    );

  }
}
