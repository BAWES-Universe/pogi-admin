import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { SchoolService } from '../../../../providers/logged-in/school.service';
import { CountryService } from '../../../../providers/logged-in/country.service';
// Models
import { School } from '../../../../models/school';

@IonicPage({
    name: 'school-form',
    segment: 'school-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-school-form',
  templateUrl: 'form.html'
})
export class SchoolFormPage {

  public model: School;
  public operation:string;
  public countries;
  
  public form: FormGroup;

  constructor(
    params: NavParams,
    public schoolService: SchoolService,
    public countryService: CountryService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if (!this.model.school_uuid) {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        domain: [""],
        website: [""],
        country: ["", Validators.required],
      });
    } else {
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.name_en, Validators.required],
        name_ar: [this.model.name_ar, Validators.required],
        domain: [this.model.domain],
        website: [this.model.website],
        country: [this.model.country, Validators.required]
      });
    }

    this.loadData();
  }

  loadData() {
    this.countryService.listAll().subscribe(result => {
      this.countries = result;
    });
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
      this.model.name_en = this.form.value.name_en;
      this.model.name_ar = this.form.value.name_ar;
      this.model.domain  = this.form.value.domain;
      this.model.website = this.form.value.website;
      this.model.country = this.form.value.country;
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
    if(!this.model.school_uuid){
      // Create
      action = this.schoolService.create(this.model);
    }else{
      // Update
      action = this.schoolService.update(this.model);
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
