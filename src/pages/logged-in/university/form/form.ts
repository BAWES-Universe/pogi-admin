import { Component } from '@angular/core';
import { ViewController, LoadingController, AlertController, NavParams } from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { UniversityService } from '../../../../providers/logged-in/university.service';
import { CountryService } from '../../../../providers/logged-in/country.service';
// Models
import { University } from '../../../../models/university';

@Component({
  selector: 'page-city-form',
  templateUrl: 'form.html'
})
export class UniversityFormPage {

  public model: University;
  public operation:string;
  public countries;
  
  public form: FormGroup;

  constructor(
    params: NavParams,
    public universityService: UniversityService,
    public countryService: CountryService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if (!this.model.university_uuid) {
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
        name_en: [this.model.university_name_en, Validators.required],
        name_ar: [this.model.university_name_ar, Validators.required],
        domain: [this.model.university_domain],
        website: [this.model.university_website],
        country: [this.model.university_country, Validators.required]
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
      this.model.university_name_en = this.form.value.name_en;
      this.model.university_name_ar = this.form.value.name_ar;
      this.model.university_domain  = this.form.value.domain;
      this.model.university_website = this.form.value.website;
      this.model.university_country = this.form.value.country;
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
    if(!this.model.university_uuid){
      // Create
      action = this.universityService.create(this.model);
    }else{
      // Update
      action = this.universityService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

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
