import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CityService } from 'src/app/services/logged-in/city.service';
import { City } from 'src/app/models/city';

@Component({
  selector: 'app-city-view',
  templateUrl: './city-view.page.html',
  styleUrls: ['./city-view.page.scss'],
})
export class CityViewPage implements OnInit {

  public city: City;

  public city_uuid = '';

  public loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    public cityService: CityService
  ) { }

  ngOnInit() { }

  ionViewDidEnter() { 
    let city_uuid = this.route.snapshot.params.city_uuid;
    this.loadData(city_uuid);
  }

  /**
   * load city data
   * @param city_uuid
   */
  loadData(city_uuid) {
    this.loading = true;
    
    this.cityService.detail(city_uuid).subscribe(response => {
      this.loading = false; 
      this.city = response;
    },_ => { 
      this.loading = false; 
    })
  }
}
