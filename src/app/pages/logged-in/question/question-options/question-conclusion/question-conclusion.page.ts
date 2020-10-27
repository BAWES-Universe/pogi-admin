import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
//services
import { ConclusionService } from 'src/app/services/logged-in/conclusion.service';


@Component({
  selector: 'page-question-conclusion',
  templateUrl: './question-conclusion.page.html',
  styleUrls: ['./question-conclusion.page.scss'],
})
export class QuestionConclusionPage implements OnInit {

  public listData: any[] = [];
  public page: number = 1;
  public totalPage: number = 0;
  public query: string = '';
  public loading: boolean = false;

  constructor(
    public _service: ConclusionService,
    public modalCtrl: ModalController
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
    // Load new set of items based on user input
    this.listData = [];
    this.loadData(ev.target.value);
  }

  /**
   * Load data
   * @param keyword
   */
  loadData(keyword) {
    this.loading = true;
    this._service.list(this.page, keyword).subscribe(response => {
      this.loading = false;
      this.listData = response.json();
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
    });
  }

  /*
   * Method perform infinite scroll which
   * will load more data just like pagination
   */
  doInfinite(infiniteScroll) {

    if (this.page == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.page += 1;
    
    this.loading = true;

    this._service.list(this.page, this.query).subscribe(items => {
      this.loading = false;

      for (let item of items.json()) {
        this.listData.push(item);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * Select conclusion
   * @param conclusion
   */
  rowSelected(conclusion) {
    let data = { 'conclusion': conclusion };
    this.modalCtrl.dismiss(data);
  }

  /**
   * close the model
   */
  dismiss() {
    let data = {};
    this.modalCtrl.dismiss(data);
  }
}
