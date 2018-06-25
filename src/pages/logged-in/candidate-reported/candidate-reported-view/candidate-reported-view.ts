import { Component } from '@angular/core';
import {NavParams, NavController, IonicPage} from 'ionic-angular';
// Models
import { CandidateReported } from '../../../../models/candidate.reported';
import { Candidate } from '../../../../models/candidate';
import { Agent } from '../../../../models/agent';

@IonicPage({
    name: 'candidate-reported-view',
    segment: 'candidate-reported-view',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-candidate-reported-view',
  templateUrl: 'candidate-reported-view.html'
})
export class CandidateReportedViewPage {

    public model: CandidateReported;

    constructor(
        public navCtrl: NavController,
        public navParams: NavParams
    ) {
        this.model = this.navParams.get('model');
    }

    /**
     * Open candidate page 
     * @param candidate 
     */
    openCandidatePage(candidate: Candidate) {
        this.navCtrl.push('candidate-view', { model: candidate });
    }

    /**
     * Open agent page 
     * @param agent 
     */
    openAgentPage(agent: Agent) {
        this.navCtrl.push('agent-view', { model: agent });
    }
}