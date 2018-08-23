import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { DegreeService } from '../../../../providers/logged-in/degree.service';
// Models
import { Degree } from '../../../../models/degree';

@IonicPage({
    name: 'degree-form',
    segment: 'degree-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-degree-form',
  templateUrl: 'degree-form.html'
})
export class DegreeFormPage {

  public model: Degree;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public degreeService: DegreeService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.degree_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        sort_order: ["", Validators.required]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.degree_name_en, Validators.required],
        name_ar: [this.model.degree_name_en, Validators.required],
        sort_order: [this.model.degree_sort_order, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.degree_name_en = this.form.value.name_en;
    this.model.degree_name_ar = this.form.value.name_ar;
    this.model.degree_sort_order = this.form.value.sort_order;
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
    if(!this.model.degree_uuid){
      // Create
      action = this.degreeService.create(this.model);
    }else{
      // Update
      action = this.degreeService.update(this.model);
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
    },
        error => {},
        ()=> {loader.dismissAll();}
        );
  }
}
