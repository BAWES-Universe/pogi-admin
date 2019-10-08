import { Component, OnInit, Input } from '@angular/core';
import { School } from 'src/app/models/school';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
//services 
import { CommonService } from 'src/app/services/common.service';
import { SchoolService } from 'src/app/services/logged-in/school.service';
import { CountryService } from 'src/app/services/logged-in/country.service';
import { CountryPage } from '../../filter/country/country.page';


@Component({
  selector: 'page-school-form',
  templateUrl: './school-form.page.html',
  styleUrls: ['./school-form.page.scss'],
})
export class SchoolFormPage implements OnInit {

  public school_uuid: string;

  @Input() model: School;

  public operation: string;
  public countries;

  public form: FormGroup;

  public loading: boolean = false;

  constructor(
    public route: ActivatedRoute,
    public commonService: CommonService,
    public schoolService: SchoolService,
    public countryService: CountryService,
    public _fb: FormBuilder,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _modalCtrl: ModalController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {

    this.school_uuid = this.route.snapshot.params.school_uuid;

    if(!this.model && this.school_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
    
    this.loadCountries();
  }

  /**
   * Load data 
   */
  loadData() {
    this.loading = true;

    this.schoolService.view(this.school_uuid).subscribe(result => {
      this.model = result;
      this.loading = false;

      this._initForm();
    })
  }

  /**
   * initialize form 
   */
  _initForm() {
    if (this.model && this.model.school_uuid) {
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.name_en, Validators.required],
        name_ar: [this.model.name_ar, Validators.required],
        domain: [this.model.domain],
        website: [this.model.website],
        country: [this.model.country, Validators.required]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        domain: [""],
        website: [""],
        country: ["", Validators.required],
      });
    }
  }

  /**
   * select country
   */
  async selectCountry() {
    const mdl = await this._modalCtrl.create({
      component: CountryPage,
      componentProps: {
        canSelectMultple: false 
      }
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      if (e.data && e.data['country']) {
        this.form.controls.country.setValue(e.data['country'].country_name_en);
        this.form.updateValueAndValidity();
      }
    });
  }
  
  /**
   * Load countries 
   */
  loadCountries() {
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
    this.model.domain = this.form.value.domain;
    this.model.website = this.form.value.website;
    this.model.country = this.form.value.country;
  }

  /**
   * Close the page
   */
  close() {
    let data = { 'refresh': false };
    this._modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.school_uuid) {
      // Create
      action = this.schoolService.create(this.model);
    } else {
      // Update
      action = this.schoolService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == "success") {
        // Close the page
        let data = { 'refresh': true, 'model': jsonResponse.detail };
        this._modalCtrl.dismiss(data);
      }

      // On Failure
      if (jsonResponse.operation == "error") {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(jsonResponse.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    });
  }
}
