import { Component, OnInit, Input } from '@angular/core';
import { LoadingController, AlertController, ModalController, PopoverController } from '@ionic/angular';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { Storage } from '@ionic/storage';
// services
import { JobService } from 'src/app/services/logged-in/job.service';
// models
import { Major } from 'src/app/models/major';
import { Country } from 'src/app/models/country';
import { Tag } from 'src/app/models/tag';
import { City } from 'src/app/models/city';
import { LocationPage } from '../../location/location.page';
import { GenderPage } from '../../filter/gender/gender.page';
import { TagPage } from '../../filter/tag/tag.page';
import { MajorPage } from '../../filter/major/major.page';
import { CountryPage } from '../../filter/country/country.page';
import { CityPage } from '../../filter/city/city.page';


@Component({
  selector: 'app-applicant-filter',
  templateUrl: './applicant-filter.page.html',
  styleUrls: ['./applicant-filter.page.scss'],
})
export class ApplicantFilterPage implements OnInit {

  public form: FormGroup;

  @Input() filterParams: string;
  @Input() query: string;

  @Input() title: string;

  // filters
  @Input() latitude;
  @Input() longitude;
  @Input() majorSelected: Major[];
  @Input() countrySelected: Country[];
  @Input() tagSelected: Tag[];

  // location filter
  @Input() autoDetectLocation = false;
  @Input() city: City;

  distanceRange: any = {lower: 0, upper: 90};

  @Input() distanceFrom;
  @Input() distanceTo;

  degrees = [
    {id: 1, title: 'Diploma'},
    {id: 2, title: 'Bachelor'},
    {id: 3, title: 'Masters'},
    {id: 4, title: 'PhD'},
  ];

  shownGroup = null;

  constructor(
    public route: ActivatedRoute,
    public storage: Storage,
    public _loadingCtrl: LoadingController,
    public _jobService: JobService,
    public _alertCtrl: AlertController,
    public _fb: FormBuilder,
    public modalCtrl: ModalController,
    public popoverCtrl: PopoverController,
    public geolocation: Geolocation
  ) {
  }

  ngOnInit() {
  }

  ionViewDidEnter() {

    if (!this.distanceFrom) {
      this.distanceFrom = 0;
    }

    if (!this.distanceTo) {
      this.distanceTo = 90;
    }

    this.distanceRange = {lower: this.distanceFrom, upper: this.distanceTo};

    this.form = this._fb.group({
      city_uuid: [this.city ? this.city.city_uuid : null],
      gender: []// params.get('gender')
    });
  }

  /**
   * close view
   */
  dismiss() {
    console.log(this.form.value.gender);
    const params = {
      'location': this.city ? this.city.city_uuid : null,
      'latitude': this.latitude,
      'longitude': this.longitude,
      'city': this.city, // to preserve selected city
      'query': this.query,
      'gender': this.form.value.gender,
      'distanceFrom': this.distanceRange.lower > 0 ? this.distanceRange.lower : null,
      'distanceTo': this.distanceRange.upper < 90 ? this.distanceRange.upper : null,
      'autoDetectLocation': this.autoDetectLocation,
      'majorSelected': this.majorSelected,
      'countrySelected': this.countrySelected,
      'tagSelected': this.tagSelected,
    };
    console.log(params);

    this.modalCtrl.dismiss(params);
  }

  /**
   * Filter form submit
   */
  submit() {
    if (this.autoDetectLocation) {
      this.getGeolocation();
    } else {
      if (!this.city) {

        this._alertCtrl.create({
          message: 'Please select your city or select <i>autodetect my position</i>',
          buttons: ['Okay']
        }).then(prompt => prompt.present());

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
      if (value) {
        this._geoLocation();
      } else {
        this._permissionPage();
      }
    });
  }

  /**
   * Open location permission page
   */
  async _permissionPage() {
    const popover = await this.popoverCtrl.create({
      component: LocationPage,
      'cssClass': 'popup-location-permission'
    });
    popover.onDidDismiss().then(e => {
      if (e.data && e.data.latitude) {
        this.latitude = e.data.latitude;
        this.longitude = e.data.longitude;
        this.dismiss();
      }
    });
    popover.present();
  }

  /**
   * get location
   */
  async _geoLocation() {
    const loading = await this._loadingCtrl.create({
      message: 'Searching Location ...'
    });
    loading.present();

    const locationOptions = {enableHighAccuracy: false, timeout: 5000, maximumAge: 1200};

    this.geolocation.getCurrentPosition(locationOptions).then(resp => {

      loading.dismiss();

      if (resp && resp.coords) {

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

    }).catch(error => {
      this.storage.set('location-permission', false).then(value => {
        loading.dismiss();
        this.getLocationByIp();
      });
    });
  }

  /**
   * Get location by IP address
   */
  async getLocationByIp() {

    const loading = await this._loadingCtrl.create({
      message: 'Getting Location By IP...'
    });
    loading.present();

    this._jobService.getLocationByIp().subscribe(result => {

      loading.dismiss();

      if (result.loc) {

        this.latitude = result.loc.split(',')[0];
        this.longitude = result.loc.split(',')[1];
        this.dismiss();

      } else {

        this._alertCtrl.create({
          message: 'Error getting location',
          buttons: ['Ok']
        }).then(prompt => prompt.present());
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
  async pickGender() {
    const mdl = await this.modalCtrl.create({
      component: GenderPage,
      componentProps: {'gender': this.form.value.gender}
    });
		mdl.present();
		mdl.onDidDismiss().then(e => {
      if (e.data) {
        this.form.controls.gender.setValue(e.data.id);
      }
		});
  }

  /**
   * Open tag page to select tag
   */
  async pickTag() {
    const mdl = await this.modalCtrl.create({
      component: TagPage,
      componentProps: {'tagSelected': this.tagSelected}
    });
		mdl.present();
		mdl.onDidDismiss().then(e => {
      console.log(e.data);
      if (!e.data || !e.data.tag) {
        return null;
      }
      if (!this.tagSelected) {
        this.tagSelected = [];
      }
      this.tagSelected.push(e.data.tag);
    });
  }

  /**
   * Remove tag from select filter list
   */
  removeTag(tag: Tag) {
    const tagSelected: Tag[] = [];

    for (const i of this.tagSelected) {
      if (i.tag_uuid != tag.tag_uuid) {
        tagSelected.push(i);
      }
    }

    this.tagSelected = tagSelected;
  }

  /**
   * Open major page to select major
   */
  async pickMajor() {
    const mdl = await this.modalCtrl.create({
      component: MajorPage,
      componentProps: {'majorSelected': this.majorSelected}
    });
		mdl.present();
		mdl.onDidDismiss().then(e => {

      if (!e.data || !e.data.major) {
        return null;
      }

      if (!this.majorSelected) {
        this.majorSelected = [];
      }
      this.majorSelected.push(e.data.major);
    });
  }

  /**
   * Remove major from select major list
   */
  removeMajor(major: Major) {
    const majorSelected: Major[] = [];

    for (const i of this.majorSelected) {
      if (i.major_uuid != major.major_uuid) {
        majorSelected.push(i);
      }
    }

    this.majorSelected = majorSelected;
  }

  /**
   * Open country page to select country
   */
  async pickCountry() {
    const mdl = await this.modalCtrl.create({
      component: CountryPage,
      componentProps: {'countrySelected': this.countrySelected}
    });
		mdl.present();
		mdl.onDidDismiss().then(e => {
      if (!e.data || !e.data.countrySelected) {
        return null;
      }

			this.countrySelected = e.data.countrySelected;
		});
  }

  /**
   * Remove country from selected country list
   */
  removeCountry(country: Country) {
    const countrySelected: Country[] = [];

    for (const i of this.countrySelected) {
      if (i.country_uuid != country.country_uuid) {
        countrySelected.push(i);
      }
    }

    this.countrySelected = countrySelected;
  }

  /**
   * Open city page to select city
   */
  async pickCity() {
    const mdl = await this.modalCtrl.create({
      component: CityPage,
    });
		mdl.present();
		mdl.onDidDismiss().then(e => {
      if (e.data && e.data.city) {
        this.city = e.data.city;
        this.latitude = e.data.city.city_latitude;
        this.longitude = e.data.city.city_longitude;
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
    // location
    this.city = this.latitude = this.longitude = this.autoDetectLocation = null;

    // range
    this.distanceRange = {lower: 0, upper: 90};

    this.majorSelected = [];
    this.countrySelected = [];
    this.tagSelected = [];

    // form
    this.form.reset();
  }
}

