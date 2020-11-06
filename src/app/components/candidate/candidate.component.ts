import { Component, OnInit, EventEmitter, Output, Input } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
//models
import { Candidate } from 'src/app/models/candidate';
//services
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
  selector: 'candidate',
  templateUrl: './candidate.component.html',
  styleUrls: ['./candidate.component.scss']
})
export class CandidateComponent implements OnInit {

  @Input() candidate: Candidate;
  @Input() job_id: number;
  @Input() selectable;

  @Output() toggle: EventEmitter<any> = new EventEmitter();

  public cloudinaryUrl = environment.cloudinaryUrl;

  constructor(
    public imageErrorService: ImageErrorService,
    public router: Router
  ) {
 
  } 

  ngOnInit() {
    
  }
  transform(value: number): string
  {
      var result:string;

      if (value % 1000 > 0)
      {
          result = Math.round(value/1000) + ' KM';
      }
      else
      {
          result = value + ' M';
      }

      return result;
  }

  /**
   * open candidate detail page
   * @param candidate
   * @param application
   */
  candidateDetailPage(candidate) {
    this.router.navigate(['/candidate-view', candidate.candidate_uuid]);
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