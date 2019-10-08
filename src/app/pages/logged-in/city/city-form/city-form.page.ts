import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//services
import { CityService } from 'src/app/services/logged-in/city.service';
import { CommonService } from 'src/app/services/common.service';
import { CountryService } from 'src/app/services/logged-in/country.service';
//models 
import { City } from 'src/app/models/city';
import { CountryPage } from '../../filter/country/country.page';


@Component({
  selector: 'app-city-form',
  templateUrl: './city-form.page.html',
  styleUrls: ['./city-form.page.scss'],
})
export class CityFormPage implements OnInit {

  public loading: boolean = false;

  public city_uuid: string;

  @Input() model: City;

  public operation: string;
  public countrylistData;

  public form: FormGroup;

  constructor(
    public route: ActivatedRoute,
    public cityService: CityService,
    public commonService: CommonService,
    public countryService: CountryService,
    public _fb: FormBuilder,
    public modalCtrl: ModalController,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewWillEnter() {
    this.city_uuid = this.route.snapshot.params.city_uuid;
    
    if(this.city_uuid && !this.model) { 
      this.loadData();
    } else {
      this.initForm();
    }
    
    this.loadCountryList();
  }

  initForm() {
    if (this.model && this.model.city_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.city_name_en, Validators.required],
        name_ar: [this.model.city_name_en, Validators.required],
        country_uuid: [this.model.country_uuid, Validators.required],
        countryName: [this.model.country? this.model.country.country_name_en: null, Validators.required],
        latitude: [this.model.city_latitude, Validators.required],
        longitude: [this.model.city_longitude, Validators.required],
        popularity: [this.model.popularity]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        country_uuid: ["", Validators.required],
        countryName: ["", Validators.required],
        latitude: ["", Validators.required],
        longitude: ["", Validators.required],
        popularity: [""]
      });
    }
  }

  loadData() {
    this.loading = true;

    this.cityService.detail(this.city_uuid).subscribe(data => {
      this.loading = false;

      this.model = data;

      this.initForm();
    }, _ => {
      this.loading = false;
    });
  }

  loadCountryList() {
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
   * select country
   */
  async selectCountry() {
    const mdl = await this.modalCtrl.create({
      component: CountryPage,
      componentProps: {
        canSelectMultple: false 
      }
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['country']) {
        this.form.controls.countryName.setValue(e.data['country'].country_name_en);
        this.form.controls.country_uuid.setValue(e.data['country'].country_uuid);
        this.form.updateValueAndValidity();
      }
    });
  }

  /**
   * Close the page
   */
  close() {
    let data = { 'refresh': false };
    this.modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.city_uuid) {
      // Create
      action = this.cityService.create(this.model);
    } else {
      // Update
      action = this.cityService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == "success") {
        // Close the page
        let data = { 'refresh': true, 'model': jsonResponse.detail };
        this.modalCtrl.dismiss(data);
      }

      // On Failure
      if (jsonResponse.operation == "error") {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(jsonResponse.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    }, _ => {
      loader.dismiss();
    });
  }
}
