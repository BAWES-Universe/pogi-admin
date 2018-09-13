import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { RoleGroupService } from '../../../../providers/logged-in/role.group.service';
// Models
import { RoleGroup } from '../../../../models/role.group';

@IonicPage({
    name: 'role-group-form',
    segment: 'role-group-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-role-group-form',
  templateUrl: 'role-group-form.html'
})
export class RoleGroupFormPage {

  public model: RoleGroup;
  public operation: string;

  public form: FormGroup; 

  constructor(
    params: NavParams,
    public roleGroupService: RoleGroupService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.role_group_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        desc_en: ["", Validators.required],
        desc_ar: ["", Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.role_group_name_en, Validators.required],
        name_ar: [this.model.role_group_name_en, Validators.required],
        desc_en: [this.model.role_group_desc_en, Validators.required],
        desc_ar: [this.model.role_group_desc_ar, Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.role_group_name_en = this.form.value.name_en;
    this.model.role_group_name_ar = this.form.value.name_ar;
    this.model.role_group_desc_en = this.form.value.desc_en;
    this.model.role_group_desc_ar = this.form.value.desc_ar;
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
    if(!this.model.role_group_uuid){
      // Create
      action = this.roleGroupService.create(this.model);
    }else{
      // Update
      action = this.roleGroupService.update(this.model);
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
