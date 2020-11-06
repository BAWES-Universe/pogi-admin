import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, AlertController, ToastController } from '@ionic/angular';
import { environment } from 'src/environments/environment';
// models
import { Tag } from 'src/app/models/tag';
import { Candidate } from 'src/app/models/candidate';
// services
import { CommonService } from 'src/app/services/common.service';
import { TagService } from 'src/app/services/logged-in/tag.service';
import { CandidateService } from 'src/app/services/logged-in/candidate.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
  selector: 'page-tag-view',
  templateUrl: './tag-view.page.html',
  styleUrls: ['./tag-view.page.scss'],
})
export class TagViewPage implements OnInit {

  public segment = 'detail';

  public tag: Tag;
  public tag_uuid: string;

  public currentPage = 1;
  public totalPage = 0;
  public totalCandidates = 0;
  public loading = false;
  public loadingcandidate = false;
  public noCandidates = false;

  public candidates: Candidate[];

  public cloudinaryUrl = environment.cloudinaryUrl;

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    public commonService: CommonService,
    public _modalCtrl: ModalController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public tagService: TagService,
    public imageErrorService: ImageErrorService,
    public candidateService: CandidateService
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    // this.tag = params.get('model');
    this.tag_uuid = this.route.snapshot.paramMap.get('tag_uuid');

    this.loadData();
  }

  /**
   * Load tag detail
   */
  async loadData() {

    this.loading = true;

    this.tagService.view(this.tag_uuid).subscribe(response => {
      this.loading = false;

      this.tag = response;

      this.loadCandidates(1);
    },
      error => {
        this.loading = false;
      });
  }

  /**
   * load agent list
   * @param page
   */
  loadCandidates(page: number) {

    this.candidates = [];
    this.noCandidates = false;

    // Load list of agent
    this.loadingcandidate = true;

    this.candidateService.basicDetailList(page, this.urlParams()).subscribe(response => {
      this.loadingcandidate = false;

      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.totalCandidates = parseInt(response.headers.get('X-Pagination-Total-Count'));
      this.candidates = response.json();

      if (this.candidates.length == 0) {
        this.noCandidates = true;
      }
    },
      error => {
        this.loadingcandidate = false;
      });
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.candidateService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for (const candidate of response) {
        this.candidates.push(candidate);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    return '&tag_uuid=' + this.tag.tag_uuid;
  }

  /**
   * When its selected
   */
  async rowSelected(model) {
    this.router.navigate(['candidate-view', model.candidate_uuid]);
  }

  /**
   * Delete Candidate
   * @param model
   */
  async deleteCandidate(model) {

    const confirm = await this._alertCtrl.create({
      header: 'Delete Candidate?',
      message: 'Are you sure you want to delete this Candidate?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on delete confirmed
   * @param model
   */
  async deleteConfirmed(model) {

    this.loadingcandidate = true;

    this.candidateService.delete(model.candidate_uuid).subscribe(jsonResp => {
      this.loadingcandidate = false;

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());

        this.loadCandidates(1); // load first page
      }
    });
  }

  /**
   * log image load error in backend
   * @param candidate
   */
  onImageLoadError(candidate) {
    console.log('error');
    this.imageErrorService.create(
      candidate.candidate_uuid,
      candidate.profile_photo,
      'candidate'
    ).subscribe(jsonResp => {
      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());
        candidate.profile_photo = null;
      }
    });
  }
}
