import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//models
import { Language } from 'src/app/models/language';
//services
import { CommonService } from 'src/app/services/common.service';
import { LanguageService } from 'src/app/services/logged-in/language.service';


@Component({
  selector: 'page-language-form',
  templateUrl: './language-form.page.html',
  styleUrls: ['./language-form.page.scss'],
})
export class LanguageFormPage implements OnInit {

  @Input() model: Language;

  public operation: string;

  public form: FormGroup;

  public loading: boolean = false;

  public language_uuid: string;

  constructor(
    public route: ActivatedRoute,
    public commonService: CommonService,
    public languageService: LanguageService,
    public _fb: FormBuilder,
    public _loadingCtrl: LoadingController,
    public _modalCtrl: ModalController,
    public _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    // Load the passed model if available
    //this.model = params.get('model');

    this.language_uuid = this.route.snapshot.params.language_uuid;

    if (!this.model && this.language_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.languageService.view(this.language_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    })
  }

  _initForm() {
    // Init Form
    if (this.model && this.model.language_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name: [this.model.language_name, Validators.required],
        name_en: [this.model.language_name_en, Validators.required],
        name_ar: [this.model.language_name_en, Validators.required]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name: ["", Validators.required],
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
      });
    } 
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.language_name = this.form.value.name;
    this.model.language_name_en = this.form.value.name_en;
    this.model.language_name_ar = this.form.value.name_ar;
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
    if (!this.model.language_uuid) {
      // Create
      action = this.languageService.create(this.model);
    } else {
      // Update
      action = this.languageService.update(this.model);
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
