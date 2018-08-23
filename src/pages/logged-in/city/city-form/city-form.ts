import { Component } from '@angular/core';
import {ViewController, LoadingController, AlertController, NavParams, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// Providers
import { CityService } from '../../../../providers/logged-in/city.service';
import { CountryService } from '../../../../providers/logged-in/country.service';
// Models
import { City } from '../../../../models/city';

@IonicPage({
    name: 'city-form',
    segment: 'city-form',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-city-form',
  templateUrl: 'city-form.html'
})
export class CityFormPage {

  public model: City;
  public operation:string;
  public countrylistData;
  
  public form: FormGroup;

  constructor(
    params: NavParams,
    public cityService: CityService,
    public countryService: CountryService,
    private _fb: FormBuilder,
    private _viewCtrl: ViewController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ){
    // Load the passed model if available
    this.model = params.get('model');

    // Init Form
    if(!this.model.city_uuid){ // Show Create Form
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        country_uuid: ["", Validators.required],
        latitude: ["", Validators.required],
        longitude: ["", Validators.required],
        popularity: [""]
      });
    }else{ // Show Update Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.city_name_en, Validators.required],
        name_ar: [this.model.city_name_en, Validators.required],
        country_uuid: [this.model.country_uuid, Validators.required],
        latitude: [this.model.city_latitude, Validators.required],
        longitude: [this.model.city_longitude, Validators.required],
        popularity: [this.model.popularity]
      });
    }

    this.loadData();
  }

  loadData() {
    this.countryService.listAll().subscribe(result => {
      this.countrylistData = result;
    });
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.city_name_en = this.form.value.name_en;
    this.model.city_name_ar = this.form.value.name_ar;
    this.model.country_uuid = this.form.value.country_uuid;
    this.model.city_latitude = this.form.value.latitude;
    this.model.city_longitude = this.form.value.longitude;
    this.model.popularity = this.form.value.popularity;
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
    if(!this.model.city_uuid){
      // Create
      action = this.cityService.create(this.model);
    }else{
      // Update
      action = this.cityService.update(this.model);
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
