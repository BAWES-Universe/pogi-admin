import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
//services
import { PaymentService } from 'src/app/services/logged-in/payment.service';
import { EmployerService } from 'src/app/services/logged-in/employer.service';
//models
import { Employer } from 'src/app/models/employer';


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
    private route: ActivatedRoute,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private paymentService: PaymentService,
    private employerService: EmployerService
  ) {
  }

  ngOnInit() {
    //this.employer = params.get('model');
    this.employer_uuid = this.route.snapshot.params.get('employer_uuid');

    this.loadDetail();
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
    this.router.navigate(['agent-view', {
      'agent_uuid': model.agent_uuid
    }]);
  }

  /**
   * Employer selected
   */
  rowSelected(model) {
    this.router.navigate(['agent-view', {
      'model': model
    }]);
  }

  /**
   * Job selected
   */
  jobSelected(model) {
    this.router.navigate(['job-view', {
      'model': model,
      'job_uuid': model.job_uuid
    }]);
  }
}