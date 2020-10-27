import {Component, OnInit} from '@angular/core';
import {ModalController} from '@ionic/angular';
// services
import {EmployerService} from 'src/app/services/logged-in/employer.service';


@Component({
  selector: 'app-employer',
  templateUrl: './employer.page.html',
  styleUrls: ['./employer.page.scss'],
})
export class EmployerPage implements OnInit {

  public employerListData: any[] = [];
  public page = 1;
  public totalPage = 0;
  public query = '';

  public noEmployerToList = false;

  public loading = false;

    constructor(
      public modalCtrl: ModalController,
      public employerService: EmployerService
    ) {
    }

    ngOnInit() {
        this.loadData('');
    }

  /**
   * Load the items
   * @param {*} ev
   * @memberof SearchItemPage
   */
    onSearchInput(ev: any) {
        this.page = 0;
    // Hide add button on new search start
        this.noEmployerToList = false;
    // Load new set of items based on user input
        this.employerListData = [];
        this.loadData(ev.target.value);
    }

  /**
   * Load cities
   * @param keyword
   */
    loadData(keyword) {
        this.loading = true;
        this.employerService.list(this.page, '&employer_company_name=' + keyword).subscribe(response => {
            this.loading = false;

          // this.page = page;
            this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
            this.employerListData = response.json();

          if (this.employerListData.length == 0) {
            this.noEmployerToList = true;
          }
        });
    }

  /*
   * Method perform infinite scroll which
   * will load more data just like pagination
   */
    doInfinite(infiniteScroll) {
        if (this.page >= this.totalPage) {
            return infiniteScroll.target.complete();
        }

        this.page += 1;

        this.loading = true;

        this.employerService.list(this.page, '&employer_company_name=' + this.query).subscribe(items => {
          for (const item of items.json()) {
            this.employerListData.push(item);
          }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

  /**
   * Select employer
   * @param m
   */
    rowSelected(m) {
        this.modalCtrl.dismiss({ 'employer': m });
    }

    /**
     * close the model
     */
    dismiss() {
      const data = {};
        this.modalCtrl.dismiss(data);
    }
}
