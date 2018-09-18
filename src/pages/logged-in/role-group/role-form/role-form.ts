import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { RoleService } from '../../../../providers/logged-in/role.service';
import {RoleGroupService} from "../../../../providers/logged-in/role.group.service";
// Models
import { Role } from '../../../../models/role';
import {RoleGroup} from "../../../../models/role.group";

@IonicPage({
    name: 'role-form',
    segment: 'role-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-role-form',
  templateUrl: 'role-form.html'
})
export class RoleFormPage {

  public model: Role;
  public roleGroups: RoleGroup[];
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public roleService: RoleService,
    public roleGroupService: RoleGroupService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');
    if (params.get('role_group_uuid')) {
        this.model.role_group_uuid = params.get('role_group_uuid');
    }

    // Init Form
    if(!this.model.role_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        desc_en: ["", Validators.required],
        desc_ar: ["", Validators.required],
        group_id: [this.model.role_group_uuid, Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.role_name_en, Validators.required],
        name_ar: [this.model.role_name_en, Validators.required],
        desc_en: [this.model.role_name_en, Validators.required],
        desc_ar: [this.model.role_name_en, Validators.required],
        group_id: [this.model.role_group_uuid, Validators.required],
      });
    }

    if (!this.model.role_group_uuid) {
        this.loadGroupData(1);
    }
    console.log("values",this.form.value);
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.role_name_en = this.form.value.name_en;
    this.model.role_name_ar = this.form.value.name_ar;
    this.model.role_desc_en = this.form.value.desc_en;
    this.model.role_desc_ar = this.form.value.desc_ar;
    this.model.role_group_uuid = this.form.value.group_id;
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
    if(!this.model.role_uuid){
      // Create
      action = this.roleService.create(this.model);
    }else{
      // Update
      action = this.roleService.update(this.model);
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

    /**
     * load role list
     * @param page
     */
    loadGroupData(page: number) {
        // Load list of role
      this.roleGroupService.list(page).subscribe(response => {
          this.roleGroups = response.json();
      });
    }
}
