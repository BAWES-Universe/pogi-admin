import { Component, OnInit, EventEmitter, Output, Input } from '@angular/core';
import { Router } from '@angular/router';
//models
import { Candidate } from 'src/app/models/candidate';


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

  constructor(
    private router: Router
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
    this.router.navigate(['/candidate-view', {
          'model': candidate
      }]);
  }
}