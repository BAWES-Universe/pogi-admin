import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//services
import { EmployerService } from 'src/app/services/logged-in/employer.service';
//models
import { Employer } from 'src/app/models/employer';


@Component({
  selector: 'app-employer-list',
  templateUrl: './employer-list.page.html',
  styleUrls: ['./employer-list.page.scss'],
})
@PreLoad('EmployerViewPage')
export class EmployerListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public totalEmployers: number;
  public loading: boolean = false;

  public filterParams = {
    name: null
  };

  public employers: Employer[];

  constructor(
    public router: Router,
    public employerService: EmployerService
  ) { }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.loadData(this.currentPage);
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null
    };
    this.loadData(1);
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.name)
      url += '&name=' + encodeURIComponent(this.filterParams.name);

    return url;
  }

  /**
   * load agent list
   * @param page 
   */
  loadData(page: number) {

    this.employers = [];

    // Load list of agent
    this.loading = true;
    this.employerService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalEmployers = response.headers.get('X-Pagination-Total-Count');
      this.employers = response.json();
    },
      error => { },
      () => { this.loading = false; }
    );
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.employerService.list(this.currentPage).subscribe(response => {
      for (let employer of response.json()) {
        this.employers.push(employer);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected, Load Detail Page
   */
  rowSelected(model) {
    this.router.navigate(['employer-view', model.employer_uuid]);
  }

  /**
   * open agent detail page 
   * @param agent 
   */
  openAgentDetail(agent) {
    this.router.navigate(['agent-view', agent.agent_uuid]);
  }
}
