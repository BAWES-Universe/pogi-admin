import { Component } from '@angular/core';
import { NavParams, NavController } from 'ionic-angular';
// Pages
import { AgentViewPage } from '../../agent/agent-view/agent-view';
import { CandidateViewPage } from '../../candidate/view/view';
// Models
import { CandidateReported } from '../../../../models/candidate.reported';
import { Candidate } from '../../../../models/candidate';
import { Agent } from '../../../../models/agent';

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
        this.navCtrl.push(CandidateViewPage, { model: candidate });
    }

    /**
     * Open agent page 
     * @param agent 
     */
    openAgentPage(agent: Agent) {
        this.navCtrl.push(AgentViewPage, { model: agent });
    }
}