import { Component } from '@angular/core';
import {NavParams, NavController, IonicPage} from 'ionic-angular';
// Models
import { CandidateReported } from '../../../../models/candidate.reported';
import { Candidate } from '../../../../models/candidate';
import { Agent } from '../../../../models/agent';
import {CandidateService} from "../../../../providers/logged-in/candidate.service";

@IonicPage({
    name: 'candidate-reported-view',
    segment: 'candidate-reported-view/:candidate_reported_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-candidate-reported-view',
  templateUrl: 'candidate-reported-view.html'
})
export class CandidateReportedViewPage {

    public model: CandidateReported;
    public candidate_reported_uuid = '';
    public loading : boolean = false;

    constructor(
        public navCtrl: NavController,
        public navParams: NavParams,
        public candidateService: CandidateService
    ) {
        this.candidate_reported_uuid = this.navParams.get('candidate_reported_uuid');
        
        this.loadData(this.candidate_reported_uuid);

        if (this.navParams.get('model')) {
            this.model = this.navParams.get('model');
        } else {
            this.candidate_reported_uuid = this.navParams.get('candidate_reported_uuid');
        
            if (this.candidate_reported_uuid) {
                this.loadData(this.candidate_reported_uuid);
            }
        }
    }

    /**
     * Open candidate page 
     * @param candidate 
     */
    openCandidatePage(candidate: Candidate) {
        this.navCtrl.push('candidate-view', { model: candidate,'candidate_uuid':candidate.candidate_uuid });
    }

    /**
     * Open agent page 
     * @param agent 
     */
    openAgentPage(agent: Agent) {
        this.navCtrl.push('agent-view', { model: agent,'agent_uuid':agent.agent_uuid });
    }

    /**
     * load reported candidate data
     * @param candidate_reported_uuid
     */
    loadData(candidate_reported_uuid) {
        this.loading = true;
        this.candidateService.detailReported(candidate_reported_uuid).subscribe(response => {
            this.model = response;
        },error1 => {},
            ()=>{this.loading = false}
        );
    }
}