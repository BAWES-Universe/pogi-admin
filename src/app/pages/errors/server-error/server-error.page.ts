import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'page-server-error',
  templateUrl: './server-error.page.html',
  styleUrls: ['./server-error.page.scss'],
})
export class ServerErrorPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  /**
   * Open homepage
   */
  home() {
    this.router.navigate(['/home']);
  }
}
