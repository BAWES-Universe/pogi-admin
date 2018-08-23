import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, ToastController, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import {JobPlaceholderService} from "../../../../../providers/logged-in/job.placeholder.service";
// Models
import { JobPlaceholder } from '../../../../../models/job.placeholder';

@IonicPage({
    name: 'job-placeholder-form',
    segment: 'job-placeholder-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-job-placeholder-form',
  templateUrl: 'form.html'
})
export class JobPlaceholderFormPage {

  public model: JobPlaceholder;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public jobPlaceholderService: JobPlaceholderService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.job_placeholder_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        keyword: ["", Validators.required],
        language: ["", Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        keyword: [this.model.keyword, Validators.required],
        language: [this.model.language, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.language = this.form.value.language;
    this.model.keyword = this.form.value.keyword;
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
    if(!this.model.job_placeholder_uuid){
      // Create
      action = this.jobPlaceholderService.create(this.model);
    }else{
      // Update
      action = this.jobPlaceholderService.update(this.model);
    }

    action.subscribe(jsonResponse => {

      // On Success
      if(jsonResponse.operation == "success"){
        // Close the page
          let toast = this._toastCtrl.create({
              message: jsonResponse.message,
              duration: 3000
          });
          toast.present();
          this._viewCtrl.dismiss();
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
