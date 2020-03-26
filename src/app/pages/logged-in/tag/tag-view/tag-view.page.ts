import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, LoadingController, AlertController, ToastController } from '@ionic/angular';
//models
import { Tag } from 'src/app/models/tag';
import { Candidate } from 'src/app/models/candidate';
//services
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

public segment: string = 'detail';

public tag: Tag;
public tag_uuid: string;

public currentPage = 1;
public totalPage = 0;
public totalCandidates = 0;
public loading:boolean = false;
public noCandidates: boolean = false; 

public candidates: Candidate[];

constructor(
  private router: Router,
  public route: ActivatedRoute,
  public commonService: CommonService,
  public _modalCtrl: ModalController,
  public _loadingCtrl: LoadingController,
  public _alertCtrl: AlertController,
  public _toastCtrl: ToastController,
  public tagService: TagService,
  public imageErrorService: ImageErrorService,
  public candidateService: CandidateService
) {  
}

ngOnInit() { }

ionViewDidEnter() { 
  //this.tag = params.get('model');
  this.tag_uuid = this.route.snapshot.paramMap.get('tag_uuid');

  this.loadData();
}

/**
 * Load tag detail 
 */
async loadData() {
  
  let loader = await this._loadingCtrl.create();
  loader.present();

  this.tagService.view(this.tag_uuid).subscribe(response => {
    loader.dismiss();
    
    this.tag = response;

    this.loadCandidates(1);
  },
  error => {
    loader.dismiss();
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
  this.loading = true;

  this.candidateService.list(page, this.urlParams()).subscribe(response => {
    this.loading = false;
    
    this.currentPage = page;
    this.totalPage = response.headers.get('X-Pagination-Page-Count');
    this.totalCandidates = response.headers.get('X-Pagination-Total-Count');
    this.candidates = response.json();

    if(this.candidates.length == 0)
      this.noCandidates = true; 
  },
  error => {
    this.loading = false;
  });
}

/**
 * Infinite scroll functionality
 * @param infiniteScroll 
 */
doInfinite(infiniteScroll) {

  if(this.currentPage == this.totalPage)
  {
      return infiniteScroll.target.complete();
  }

  this.currentPage++;

  this.candidateService.list(this.currentPage, this.urlParams()).subscribe(response => {
    for(let candidate of response) {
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

  let confirm = await this._alertCtrl.create({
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

    let loader = await this._loadingCtrl.create();
    loader.present();

    this.candidateService.delete(model.candidate_uuid).subscribe(jsonResp => {
      loader.dismiss();
      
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

        this.loadCandidates(1);//load first page
      }      
    });
  }

  /**
   * log image load error in backend 
   * @param candidate 
   */
  onImageLoadError(candidate) {

    this.imageErrorService.create(
      candidate.candidate_uuid,
      candidate.profile_photo,
      'candidate'
    );

    candidate.profile_photo = null;
  }
}
