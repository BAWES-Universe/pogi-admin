import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//models 
import { BenefitSuggestion } from 'src/app/models/benefit.suggestion';
//services 
import { CommonService } from 'src/app/services/common.service';
import { BenefitSuggestionService } from 'src/app/services/logged-in/benefit.suggestion.service';


@Component({
  selector: 'page-benefit-suggestion-form',
  templateUrl: './benefit-suggestion-form.page.html',
  styleUrls: ['./benefit-suggestion-form.page.scss'],
})
export class BenefitSuggestionFormPage implements OnInit {

  @Input() model: BenefitSuggestion;

  public operation: string;

  public form: FormGroup;

  private benefit_suggestion_uuid: string; 

  private loading: boolean = false; 

  constructor(
    private commonService: CommonService,
    public benefitService: BenefitSuggestionService,
    private route: ActivatedRoute,
    private _fb: FormBuilder,
    private modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    if(!this.model) {
      this.benefit_suggestion_uuid = this.route.snapshot.params['benefit_suggestion_uuid'];
      this.loadData();
    }
  }

  loadData() {
    
    this.loading = true; 

    this.benefitService.view(this.benefit_suggestion_uuid).subscribe(response => {
      this.loading = false; 
      this.model = response;

      this.initForm();
    });
  }

  initForm() {
    if (this.model && this.model.benefit_suggestion_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.benefit_name, Validators.required],
        name_ar: [this.model.benefit_name_ar, Validators.required]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.benefit_name = this.form.value.name_en;
    this.model.benefit_name_ar = this.form.value.name_ar;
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
    if (!this.model.benefit_suggestion_uuid) {
      // Create
      action = this.benefitService.create(this.model);
    } else {
      // Update
      action = this.benefitService.update(this.model);
    }

    action.subscribe(jsonResponse => {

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
        }).then(alert => alert.present());
      }

      loader.dismiss();
    }, _ => { 
      loader.dismiss(); 
    });
  }
}
