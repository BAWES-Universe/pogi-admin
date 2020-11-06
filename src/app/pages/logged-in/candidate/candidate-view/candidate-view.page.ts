import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ModalController, ToastController, AlertController, LoadingController } from '@ionic/angular';
import { Location } from '@angular/common';
import { environment } from 'src/environments/environment';
//model
import { Candidate } from 'src/app/models/candidate';
//services
import { CandidateService } from 'src/app/services/logged-in/candidate.service';
import { CommonService } from 'src/app/services/common.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
  selector: 'app-candidate-view',
  templateUrl: './candidate-view.page.html',
  styleUrls: ['./candidate-view.page.scss'],
})
export class CandidateViewPage implements OnInit {

  @Input() candidate_uuid: string;
  @Input() candidate: Candidate;

  public segment = 'details';

  public JOBSEEK_ACTIVELY_LOOKING_FOR_JOB = '🔥 Actively Looking for a job';
  public JOBSEEK_NOT_LOOKING_BUT_OPEN_TO_OFFERS = '🙊 Not looking but open to offers';
  public JOBSEEK_NOT_LOOKING_AND_CLOSED_TO_OFFERS = '🙈 Not looking and closed to offers';

  public inCompleteOptionalTasks = [];
  public inCompleteRequiredTasks = [];
  public loading = false;

  public cloudinaryUrl = environment.cloudinaryUrl;

  public tasks: any = [];

  constructor(
    public route: ActivatedRoute,
    private location: Location,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController,
    public commonService: CommonService,
    public imageErrorService: ImageErrorService,
    public candidateService: CandidateService
  ) { }

  ngOnInit() { }

  ionViewDidEnter() {
    if (!this.candidate) {
      this.candidate_uuid = this.route.snapshot.paramMap.get('candidate_uuid');
      this.loadData();
    }
  }

  /**
   * load candidate details
   */
  async loadData() {
    this.loading = true;

    let candidate = new Candidate;
    candidate.candidate_uuid = this.candidate_uuid;

    this.candidateService.detail(candidate).subscribe(data => {
      this.candidate = data;
      this.loadCandidateJobSeeking();

      this.isInComplete();

      this.loading = false;

    }, () => {
      this.loading = false;
    })
  }

  loadCandidateJobSeeking() {

    this.candidateService.getJobSeekingPref(this.candidate.candidate_uuid).subscribe(jobListingData => {
      this.loading = false;
      if (this.candidate && jobListingData.preference) {
        this.candidate.preference_remote = jobListingData.preference.preference_remote;
        this.candidate.preferedCities = jobListingData.preference.cities;
        this.candidate.preferedAreas = jobListingData.preference.areas;
        this.candidate.preferedIndustries = jobListingData.preference.industries;
        this.candidate.preferedJobRoles = jobListingData.preference.jobRoles;
        this.candidate.preferedJobTypes = jobListingData.preference.jobTypes;
      }
    });
  }

  /**
   * change status change
   * @param {number} status
   */
  async changeStatus(status: number) {
    let confirm = await this._alertCtrl.create({
      header: 'Change Status?',
      message: 'Are you sure you want to change Candidate Status?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.changeStatusConfirmed(status)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on status change confirmed
   * @param status
   */
  async changeStatusConfirmed(status) {

    this.loading = true;

    this.candidateService.changeStatus(this.candidate, status).subscribe(jsonResp => {

      if (jsonResp.operation == 'error') {

        this._alertCtrl.create({
          header: 'Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());
      }

      this.loading = false;

      this.dismiss();

    }, _ => {

      this.loading = false;
    });
  }

  /**
   * Check is profile incomplete?
   */
  async isInComplete() {

    if (!this.candidate) {
      return null;
    }

    this.inCompleteOptionalTasks = [];
    this.inCompleteRequiredTasks = [];

    this.inCompleteRequiredTasks = this.inCompleteBasic().concat(this.inCompleteEducation());

    this.inCompleteOptionalTasks = this.inCompleteLanguage()
      .concat(this.inCompleteSkills())
      .concat(this.inCompleteExperience());

    let haveCompleteProfile = this.inCompleteRequiredTasks.length > 0 ? false : true;

    this.candidate.isProfileCompleted = haveCompleteProfile;
  }

  /**
   * is basic details incomplete
   */
  inCompleteBasic() {
    let inCompleteRequiredTasks = [];

    if (
      !this.candidate.firstname || this.candidate.firstname.length == 0 ||
      !this.candidate.lastname || this.candidate.lastname.length == 0
    ) {
      inCompleteRequiredTasks.push('User name');
    }

    if (!this.candidate.dob || this.candidate.dob.length == 0) {
      inCompleteRequiredTasks.push('Date of Birth');
    }

    if (!this.candidate.objective || this.candidate.objective.length == 0) {
      inCompleteRequiredTasks.push('Objective');
    }

    if (!this.candidate.contact_number || this.candidate.contact_number.length == 0) {
      inCompleteRequiredTasks.push('Contact nnumber');
    }

    if ([0, 1, 2].indexOf(this.candidate.gender) == -1) {
      inCompleteRequiredTasks.push('Gender');
    }

    if (!this.candidate.nationality) {
      inCompleteRequiredTasks.push('Nationality');
    }

    if (!this.candidate.city_uuid || this.candidate.city_uuid.length == 0) {
      inCompleteRequiredTasks.push('Location');
    }

    return inCompleteRequiredTasks;
  }

  /**
   * is education incomplete
   */
  inCompleteEducation() {
    let inCompleteRequiredTasks = [];

    if (this.candidate && this.candidate.candidateEducations && this.candidate.candidateEducations.length == 0) {
      inCompleteRequiredTasks.push('Education');
    }

    return inCompleteRequiredTasks;
  }

  /**
   * is experience incomplete
   */
  inCompleteExperience() {
    let inCompleteOptionalTasks = [];

    if (this.candidate && this.candidate.candidateExperiences && this.candidate.candidateExperiences.length == 0) {
      inCompleteOptionalTasks.push('Experience');
    }

    return inCompleteOptionalTasks;
  }

  /**
   * is skills incomplete
   */
  inCompleteSkills() {
    let inCompleteOptionalTasks = [];

    if (!this.candidate.candidateSkills || this.candidate.candidateSkills.length == 0) {
      inCompleteOptionalTasks.push('Skill');
    }

    return inCompleteOptionalTasks;
  }

  /**
   * is language incomplete
   */
  inCompleteLanguage() {
    let inCompleteOptionalTasks = [];

    if (!this.candidate.candidateLanguages || this.candidate.candidateLanguages.length == 0) {
      inCompleteOptionalTasks.push('Language');
    }

    return inCompleteOptionalTasks;
  }

  /**
   * log image load error in backend
   */
  onImageLoadError() {

    this.imageErrorService.create(
      this.candidate.candidate_uuid,
      this.candidate.profile_photo,
      'candidate'
    );

    this.candidate.profile_photo = null;
  }

  /**
   * dismiss view
   */
  dismiss() {
    this.location.back();
  }
}
