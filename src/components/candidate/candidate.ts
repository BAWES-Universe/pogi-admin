import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NavController } from 'ionic-angular';
//models
import { Candidate } from '../../models/candidate';
//pages
import { CandidateViewPage } from '../../pages/logged-in/candidate/view/view';


/**
 * Candidate Component
 */
@Component({
  selector: 'candidate',
  templateUrl: 'candidate.html'
})
export class CandidateComponent {

    @Input() candidate: Candidate;
    @Input() job_id: number;
    @Input() selectable;

    @Output() toggle: EventEmitter<any> = new EventEmitter();

    constructor(
        public navCtrl: NavController
    ) {
   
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
        this.navCtrl.push(CandidateViewPage, {
            'model': candidate
        });
    }
}
