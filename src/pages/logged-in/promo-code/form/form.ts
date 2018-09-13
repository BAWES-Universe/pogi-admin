import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import {PromoCodeService} from "../../../../providers/logged-in/promo.code.service";
// Models
import {PromoCode} from "../../../../models/promo.code";

@IonicPage({
    name: 'promo-code-form',
    segment: 'promo-code-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-promo-code-form',
  templateUrl: 'form.html'
})
export class PromoCodeFormPage {

  public model: PromoCode;
  public operation:string;

  public form: FormGroup;

  constructor(
    params: NavParams,
    public promoService: PromoCodeService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.code_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
          code_text: ["", Validators.required],
          code_max_usage: ["", Validators.required],
          code_expiry_date: ["", Validators.required],
          code_credit: ["", Validators.required]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
          code_text: [this.model.code_text, Validators.required],
          code_max_usage: [this.model.code_max_usage, Validators.required],
          code_expiry_date: [this.model.code_expiry_date, Validators.required],
          code_credit: [this.model.code_credit, Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm(){
    this.model.code_text = this.form.value.code_text;
    this.model.code_max_usage = this.form.value.code_max_usage;
    this.model.code_expiry_date = this.form.value.code_expiry_date;
    this.model.code_credit = this.form.value.code_credit;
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
    if(!this.model.code_uuid){
      // Create
      action = this.promoService.create(this.model);
    }else{
      // Update
      action = this.promoService.update(this.model);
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
