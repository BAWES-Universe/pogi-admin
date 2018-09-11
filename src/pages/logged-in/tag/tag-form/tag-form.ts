import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { TagService } from '../../../../providers/logged-in/tag.service';
// Models
import { Tag } from '../../../../models/tag';

@IonicPage({
    name: 'tag-form',
    segment: 'tag-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-tag-form',
  templateUrl: 'tag-form.html'
})
export class TagFormPage {

  public model: Tag;
  public operation:string;
  public suggestedTag:string = '';

  public form: FormGroup;

  constructor(
    params: NavParams,
    public tagService: TagService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');
    this.suggestedTag = params.get('text');

    // Init Form
    if(this.model && !this.model.tag_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: [this.suggestedTag, Validators.required],
        description: [this.suggestedTag, Validators.required],
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.tag_name_en, Validators.required],
        description: [this.model.tag_description, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.tag_name_en = this.form.value.name_en;
    this.model.tag_description = this.form.value.description;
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
    if(!this.model.tag_uuid){
      // Create
      action = this.tagService.create(this.model);
    }else{
      // Update
      action = this.tagService.update(this.model);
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
