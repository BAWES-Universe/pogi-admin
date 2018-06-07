import { Component } from '@angular/core';
import { IonicPage, ModalController, ViewController, LoadingController, AlertController, NavParams, PopoverController } from 'ionic-angular';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Storage } from '@ionic/storage';
import { Geolocation } from '@ionic-native/geolocation';
//pages
import { CityPage } from '../../../filter/city/city';
import { LocationPage } from '../../../location/location';
//models
import { City } from '../../../../../models/city';
import { Major } from '../../../../../models/major';
import { Country } from '../../../../../models/country';
import { Tag } from '../../../../../models/tag';
//service
import { JobService } from '../../../../../providers/logged-in/job.service';

/**
 * Page for agent to select filter parameters to search candidate 
 */
@IonicPage({
  name: 'applicant-filter',
  segment: 'applicant-filter',
  defaultHistory: ['job-list'],
  priority: 'low'
})
@Component({
  selector: 'page-applicant-filter',
  templateUrl: 'filters.html'
})
export class ApplicantFilterPage {

  public form: FormGroup;
  
  public filterParams:string;
  public query: string;

  public title: string;
  
  //filters
  public latitude;
  public longitude;
  public majorSelected: Major[];
  public countrySelected: Country[];
  public tagSelected: Tag[];

  //location filter
  public autoDetectLocation: boolean = false;    
  public distanceRange: any = { lower: 0, upper: 90 };  
  public city: City;

  degrees = [
    { id: 1, title: "Diploma"},
    { id: 2, title: "Bachelor"},
    { id: 3, title: "Masters"},
    { id: 4, title: "PhD"},
  ];

  shownGroup = null;
  
  constructor(
    public storage: Storage,
    public _loadingCtrl: LoadingController,
    public _viewCtrl: ViewController,
    public params: NavParams,
    public _jobService: JobService,
    public _alertCtrl: AlertController,
    public _fb: FormBuilder,
    public modalCtrl: ModalController,
    public popoverCtrl: PopoverController,
    public geolocation: Geolocation
  ) {

    this.title = this.params.get('title');

    let distanceFrom = this.params.get('distanceFrom');
    let distanceTo = this.params.get('distanceTo');

    if(!distanceFrom)
      distanceFrom = 0;

    if(!distanceTo)
       distanceTo = 90;
      
    this.distanceRange = { lower: distanceFrom, upper: distanceTo };

    this.autoDetectLocation = params.get('autoDetectLocation');
    this.latitude = params.get('latitude');
    this.longitude = params.get('longitude');
    this.city = params.get('city');
    
    this.query = params.get('query');
    this.majorSelected = params.get('majorSelected');
    this.tagSelected = params.get('tagSelected');
    this.countrySelected = params.get('countrySelected');

    this.form = this._fb.group({
      city_uuid: [this.city?this.city.city_uuid:null],
      gender: [params.get('gender')]
    });
  }
  
  /**
   * close view
   */
  dismiss() {

    let params = {
      'location': this.city?this.city.city_uuid:null,
      'latitude': this.latitude,
      'longitude': this.longitude,
      'city' : this.city,//to preserve selected city
      'query' : this.query,
      'gender':this.form.value.gender,
      'distanceFrom': this.distanceRange.lower > 0 ? this.distanceRange.lower : null,
      'distanceTo': this.distanceRange.upper < 90 ? this.distanceRange.upper : null,
      'autoDetectLocation': this.autoDetectLocation,
      'majorSelected': this.majorSelected,
      'countrySelected': this.countrySelected,
      'tagSelected': this.tagSelected,
    };

    this._viewCtrl.dismiss(params);
  }

  /**
   * Filter form submit
   */
  submit() {
    if(this.autoDetectLocation) {
      this.getGeolocation();
    } else {

      if(!this.city) {
        let prompt = this._alertCtrl.create({
          message: "Please select your city or select <i>autodetect my position</i>",
          buttons: ["Okay"]
        });
        prompt.present();
        return false;
      }

      this.dismiss();
    }       
  }
  
  /**
   * Get geolocation 
   */
  getGeolocation() {
    this.storage.get('location-permission').then(value => {
        if(value) 
        {
            this._geoLocation();
        }
        else
        {
            this._permissionPage();
        }
    });
  }

  /**
   * Open location permission page
   */
  _permissionPage() {
    let popover = this.popoverCtrl.create(LocationPage, {}, { 'cssClass': 'popup-location-permission' });
    popover.onDidDismiss(data => {
      this.latitude = data.latitude;
      this.longitude = data.longitude;
      this.dismiss();
    });
    popover.present();
  }

  /**
   * get location 
   */
  _geoLocation() {
    let loading = this._loadingCtrl.create({
      content: 'Searching Location ...'
    });
    loading.present();

    let locationOptions = { enableHighAccuracy: false, timeout: 5000, maximumAge: 1200 };

    this.geolocation.getCurrentPosition(locationOptions).then((resp) => {

      loading.dismiss();

      if(resp && resp.coords) {
          
        this.storage.set('location-permission', true).then(value => {
          this.latitude = resp.coords.latitude;
          this.longitude = resp.coords.longitude;
          this.dismiss();
        });

      } else {
        this.storage.set('location-permission', false).then(value => {
          this.getLocationByIp();
        });
      }        

    }).catch((error) => {    
      this.storage.set('location-permission', false).then(value => {
        loading.dismiss();
        this.getLocationByIp();
      });
    });
  }
  
  /**
   * Get location by IP address 
   */
  getLocationByIp() {

    let loading = this._loadingCtrl.create({
      content: 'Getting Location By IP...'
    });
    loading.present();

    this._jobService.getLocationByIp().subscribe(result => {
      
      loading.dismiss();

      if(result.loc) {
          
        this.latitude = result.loc.split(',')[0];
        this.longitude = result.loc.split(',')[1];
        this.dismiss();

      } else {

        let prompt = this._alertCtrl.create({
          message: 'Error getting location',
          buttons: ['Ok']
        });
        prompt.present();
      }    
    });
  }

  /**
   * Reset gender field in form 
   */
  resetGender() {
    this.form.controls.gender.setValue(null);
  }

  /**
   * Open popup to select gender 
   */
  pickGender() {
    let mdl = this.modalCtrl.create('gender', { 'gender': this.form.value.gender });
		mdl.present();
		mdl.onDidDismiss(data => {
      if(data) {
        this.form.controls.gender.setValue(data.gender);
      }
		});
  }

  /**
   * Open tag page to select tag
   */
  pickTag() {
    let mdl = this.modalCtrl.create('tag', { 'tagSelected': this.tagSelected });
		mdl.present();
		mdl.onDidDismiss(data => {
      if(!data || !data.tagSelected) 
        return null;

			this.tagSelected = data.tagSelected;
		});
  }

  /**
   * Remove tag from select filter list
   */
  removeTag(tag: Tag) {
    let tagSelected: Tag[] = [];

    for(let i of this.tagSelected) {
      if(i.tag_uuid != tag.tag_uuid) 
        tagSelected.push(i);
    }

    this.tagSelected = tagSelected;
  }

  /**
   * Open major page to select major
   */
  pickMajor() {
    let mdl = this.modalCtrl.create('major', { 'majorSelected': this.majorSelected });
		mdl.present();
		mdl.onDidDismiss(data => {
      if(!data || !data.majorSelected) 
        return null;
     
      this.majorSelected = data.majorSelected;
		});
  }

  /**
   * Remove major from select major list 
   */
  removeMajor(major: Major) {
    let majorSelected: Major[] = [];
    
    for(let i of this.majorSelected) {
      if(i.major_uuid != major.major_uuid) 
        majorSelected.push(i);
    }

    this.majorSelected = majorSelected;
  }
  
  /**
   * Open country page to select country
   */
  pickCountry() {
    let mdl = this.modalCtrl.create('country', { 'countrySelected': this.countrySelected });
		mdl.present();
		mdl.onDidDismiss(data => {
      if(!data || !data.countrySelected) 
        return null;

			this.countrySelected = data.countrySelected;
		});
  }

  /**
   * Remove country from selected country list 
   */
  removeCountry(country: Country) {
    let countrySelected: Country[] = [];
    
    for(let i of this.countrySelected) {
      if(i.country_uuid != country.country_uuid) 
        countrySelected.push(i);
    }

    this.countrySelected = countrySelected;
  }
  
  /**
   * Open city page to select city
   */
  pickCity() {
    let mdl = this.modalCtrl.create(CityPage);
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.city) {
        this.city = data.city;
        this.latitude = data.city.city_latitude;
        this.longitude = data.city.city_longitude;
			}
		});
  }

  /**
   * toggle div
   * @param group 
   */
  toggleGroup(group) {
    if (this.isGroupShown(group)) {
        this.shownGroup = null;
    } else {
        this.shownGroup = group;
    }
  }

  /**
   * show hide div
   * @param group 
   */
  isGroupShown(group) {
      return this.shownGroup === group;
  }

  /**
   * Reset filter
   */
  reset() {
    //location
    this.city = this.latitude = this.longitude = this.autoDetectLocation = null;
      
    //range
    this.distanceRange = { lower: 0, upper: 90 };

    this.majorSelected = [];
    this.countrySelected = [];
    this.tagSelected = [];

    //form
    this.form.reset();
  }
}
