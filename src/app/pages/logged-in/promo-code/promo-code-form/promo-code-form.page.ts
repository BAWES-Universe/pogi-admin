import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, LoadingController, AlertController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { PromoCodeService } from 'src/app/services/logged-in/promo.code.service';
//models
import { PromoCode } from 'src/app/models/promo.code';


@Component({
  selector: 'app-promo-code-form',
  templateUrl: './promo-code-form.page.html',
  styleUrls: ['./promo-code-form.page.scss'],
})
export class PromoCodeFormPage implements OnInit {

  private loading: boolean = false;

  private code_uuid: string;

  @Input() model: PromoCode;

  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public promoService: PromoCodeService,
    private _fb: FormBuilder,
    private _modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) { }

  ngOnInit() { }

  ionViewDidEnter() {
    // Load the passed model if available
    //this.model = params.get('model');

    this.code_uuid = this.route.snapshot.params.code_uuid;

    if(this.code_uuid && !this.model) { 
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.promoService.view(this.code_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  _initForm() {
    if (this.model && this.model.code_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        code_text: [this.model.code_text, Validators.required],
        code_max_usage: [this.model.code_max_usage, Validators.required],
        code_expiry_date: [this.model.code_expiry_date, Validators.required],
        code_credit: [this.model.code_credit, Validators.required]
      });
      
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        code_text: ["", Validators.required],
        code_max_usage: ["", Validators.required],
        code_expiry_date: ["", Validators.required],
        code_credit: ["", Validators.required]
      });
    } 
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.code_text = this.form.value.code_text;
    this.model.code_max_usage = this.form.value.code_max_usage;
    this.model.code_expiry_date = this.form.value.code_expiry_date;
    this.model.code_credit = this.form.value.code_credit;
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
    if (!this.model.code_uuid) {
      // Create
      action = this.promoService.create(this.model);
    } else {
      // Update
      action = this.promoService.update(this.model);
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
