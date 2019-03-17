import { Component, OnInit } from '@angular/core';
import { Employer } from 'src/app/models/employer';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup , Validators} from '@angular/forms';
import { LoadingController, ModalController, AlertController } from '@ionic/angular';
import { EmployerService } from 'src/app/services/logged-in/employer.service';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-employer-reach-out-limit-form',
  templateUrl: './employer-reach-out-limit-form.page.html',
  styleUrls: ['./employer-reach-out-limit-form.page.scss'],
})
export class EmployerReachOutLimitFormPage implements OnInit {

  public loading: boolean = false;

  public employer_uuid: string;
  public model: any;
  public form: FormGroup;

  constructor(
    public route: ActivatedRoute,
    public _fb: FormBuilder,
    public _loadingCtrl: LoadingController,
    public employerService: EmployerService,
    public modalCtrl: ModalController,
    public commonService: CommonService,
    public _alertCtrl: AlertController
  ) { 
    
  }

  ngOnInit() {
  }

  ionViewDidEnter() { 

    this.employer_uuid = this.route.snapshot.paramMap.get('employer_uuid');

    if (this.employer_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;
    this.employerService.detail(this.employer_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;
    });
  }

  _initForm() {
    if (this.model && this.model.employer_uuid) {
      this.form = this._fb.group({
        employer_reach_out_limit: [this.model.employer_reach_out_limit, Validators.required]
      });
    } 
  }


    /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.employer_reach_out_limit = this.form.value.employer_reach_out_limit;
  }


    /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    this.employerService.updateEmployerReachOutLimit(this.model).subscribe(jsonResponse => {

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
    },
      error => { },
      () => {
        loader.dismiss();
      });
  }

}
