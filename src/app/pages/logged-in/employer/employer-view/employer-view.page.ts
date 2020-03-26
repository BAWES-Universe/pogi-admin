import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController, ModalController } from '@ionic/angular';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';
import { EmployerService } from 'src/app/services/logged-in/employer.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';
//models
import { Employer } from 'src/app/models/employer';
//pages
import { EmployerReachOutLimitFormPage } from '../employer-reach-out-limit-form/employer-reach-out-limit-form.page';


@Component({
  selector: 'page-employer-view',
  templateUrl: './employer-view.page.html',
  styleUrls: ['./employer-view.page.scss'],
})
export class EmployerViewPage implements OnInit {

  public segment = 'details';

  public loading: boolean;

  public employer_uuid: string;
  public employer: Employer;

  constructor(
    public route: ActivatedRoute,
    public router: Router,
    public alertCtrl: AlertController,
    public toastCtrl: ToastController,
    public paymentService: PaymentService,
    public imageErrorService: ImageErrorService,
    public employerService: EmployerService,
    public _modalCtrl: ModalController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    //this.employer = params.get('model');
    this.employer_uuid = this.route.snapshot.paramMap.get('employer_uuid');

    this.loadDetail();
  }


/**
 * Update employer_reach_out_limit
 */
  async updateEmployerReachOutLimit() {
    let modal = await this._modalCtrl.create({
      component: EmployerReachOutLimitFormPage,
      componentProps: {
        model: this.employer
      }
    });
    // Refresh List if required
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadDetail();//load first page
      }
    });
    modal.present();
  }

  /**
   * Load employer detail 
   */
  loadDetail() {
    this.loading = true;

    this.employerService.detail(this.employer_uuid).subscribe(data => {
      this.loading = false;

      this.employer = data;
    });
  }

  async addCredits() {
    let alert = await this.alertCtrl.create({
      header: 'Add Credits',
      inputs: [
        {
          name: 'credits',
          placeholder: 'Credits'
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'add',
          handler: data => {
            if (data.credits) {

              this.paymentService.addCredits(this.employer_uuid, data.credits).subscribe(response => {
                if (response.operation == 'success') {
                  this.employer.credit += parseInt(data.credits)
                }

                this.toastCtrl.create({
                  message: response.message,
                  duration: 3000
                }).then(toast => toast.present());
              });

            } else {
              return false;
            }
          }
        }
      ]
    });
    alert.present();
  }

  /**
   * Open agent detail page 
   */
  openAgentDetail(model) {
    this.router.navigate(['agent-view', model.agent_uuid]);
  }

  /**
   * Employer selected
   */
  rowSelected(model) {
    this.router.navigate(['agent-view', model.agent_uuid]);
  }

  /**
   * Job selected
   */
  jobSelected(model) {
    this.router.navigate(['job-view', model.job_uuid]);
  }

  /**
   * log image load error in backend 
   * @param employer 
   */
  onImageLoadError(employer) {

    this.imageErrorService.create(
      employer.employer_uuid,
      employer.employer_logo,
      'employer'
    );

    employer.employer_logo = null;
  }
}