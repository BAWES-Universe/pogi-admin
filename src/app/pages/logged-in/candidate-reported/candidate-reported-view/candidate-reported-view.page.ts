import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
//services 
import { CandidateService } from 'src/app/services/logged-in/candidate.service';
//models
import { CandidateReported } from 'src/app/models/candidate.reported';
import { Candidate } from 'src/app/models/candidate';
import { Agent } from 'src/app/models/agent';


@Component({
  selector: 'app-candidate-reported-view',
  templateUrl: './candidate-reported-view.page.html',
  styleUrls: ['./candidate-reported-view.page.scss'],
})
export class CandidateReportedViewPage implements OnInit {

  public model: CandidateReported;
  public candidate_reported_uuid = '';
  public loading: boolean = false;

  constructor(
    public route: ActivatedRoute,
    private router: Router,
    public candidateService: CandidateService
  ) {
  }

  ngOnInit() {
    this.candidate_reported_uuid = this.route.snapshot.params.get('candidate_reported_uuid');
    this.loadData(this.candidate_reported_uuid);
  }

  /**
   * Open candidate page 
   * @param candidate 
   */
  openCandidatePage(candidate: Candidate) {
    this.router.navigate([
      'candidate-view',
      { 'candidate_uuid': candidate.candidate_uuid }
    ]);
  }

  /**
   * Open agent page 
   * @param agent 
   */
  openAgentPage(agent: Agent) {
    this.router.navigate(['agent-view', {
      'agent_uuid': agent.agent_uuid
    }]);
  }

  /**
   * load reported candidate data
   * @param candidate_reported_uuid
   */
  loadData(candidate_reported_uuid) {
    this.loading = true;
    this.candidateService.detailReported(candidate_reported_uuid).subscribe(response => {
      this.loading = false
      this.model = response;
    }, _ => {
      this.loading = false
    });
  }
}