import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { DegreeGroupService } from '../../../../providers/logged-in/degree.group.service';
// Models
import { DegreeGroup } from '../../../../models/degree.group';

@IonicPage({
    name: 'degree-group-form',
    segment: 'degree-group-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-degree-group-form',
  templateUrl: 'degree-group-form.html'
})
export class DegreeGroupFormPage {

  public model: DegreeGroup;
  public operation: string;

  public form: FormGroup; 

  constructor(
    params: NavParams,
    public degreeGroupService: DegreeGroupService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.degree_group_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        sort_order: ["", Validators.required]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.degree_group_name_en, Validators.required],
        name_ar: [this.model.degree_group_name_en, Validators.required],
        sort_order: [this.model.degree_group_sort_order, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.degree_group_name_en = this.form.value.name_en;
    this.model.degree_group_name_ar = this.form.value.name_ar;
    this.model.degree_group_sort_order = this.form.value.sort_order;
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
    if(!this.model.degree_group_uuid){
      // Create
      action = this.degreeGroupService.create(this.model);
    }else{
      // Update
      action = this.degreeGroupService.update(this.model);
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
        ()=>{loader.dismissAll();}
        );
  }
}
