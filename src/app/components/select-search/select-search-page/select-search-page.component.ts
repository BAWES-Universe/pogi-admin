import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';


@Component({
  selector: 'select-search-page',
  templateUrl: './select-search-page.component.html',
  styleUrls: ['./select-search-page.component.scss']
})
export class SelectSearchPageComponent implements OnInit {

  public searchInput: string = "";

  @Input() collection: any[];
  @Input() labelAttr: string;

  // The collection data being presented to user
  public displayedCollection: any;

  constructor(
    private modalCtrl: ModalController
  ) {
    //this.collection = this.activeRoute. get("collection");
    //this.labelAttr = params.get("labelAttr");

    if (!this.collection) {
      this.collection = [];
    }

    this.displayedCollection = this.collection.slice();
  }

  ngOnInit() {
  }

  /**
   * When an item is selected from list
   */
  onSelect(selectedItem) {
    this.modalCtrl.dismiss(selectedItem);
  }

  /**
   * Display search results based on user input
   */
  searchFilter($event) {

    let searchInput = this.searchInput.toLowerCase();

    if (searchInput) {
      this.displayedCollection = this.collection.filter((collectionItem) => {
        return collectionItem[this.labelAttr].toLowerCase().indexOf(searchInput) >= 0;
      });
    } else {
      this.displayedCollection = this.collection.slice();
    }
  }
}
