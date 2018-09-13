import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { JobTypeService } from '../../../../../providers/logged-in/job.type.service';
// Models
import { JobType } from '../../../../../models/job.type';

@IonicPage({
    name: 'job-type-form',
    segment: 'job-type-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-job-type-form',
  templateUrl: 'job-type-form.html'
})
export class JobTypeFormPage {

  public model: JobType;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public jobTypeService: JobTypeService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.job_type_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.job_type_name_en, Validators.required],
        name_ar: [this.model.job_type_name_en, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.job_type_name_en = this.form.value.name_en;
    this.model.job_type_name_ar = this.form.value.name_ar;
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
    if(!this.model.job_type_uuid){
      // Create
      action = this.jobTypeService.create(this.model);
    }else{
      // Update
      action = this.jobTypeService.update(this.model);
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
    });
  }
}
