import { Component, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
//services
import { AgentService } from 'src/app/services/logged-in/agent.service';


@Component({
    selector: 'app-agent',
    templateUrl: './agent.page.html',
    styleUrls: ['./agent.page.scss'],
})
export class AgentPage implements OnInit {

    public agentListData: any[] = [];
    public page: number = 1;
    public totalPage = 0;
    public query: string = '';

    public noAgentToList: boolean = false;

    public loading: boolean = false;

    constructor(
        public agentService: AgentService,
        public loadingCtrl: LoadingController,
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
        this.page = 0;
        //Hide add button on new search start
        this.noAgentToList = false;
        // Load new set of items based on user input 
        this.agentListData = [];
        this.loadData(ev.target.value);
    }

    /**
     * Load cities
     * @param keyword 
     */
    loadData(keyword) {
        this.loading = true;
        this.agentService.list(this.page, '&name=' + this.query).subscribe(response => {
            this.loading = false;

            //this.page = page;
            this.totalPage = response.headers.get('X-Pagination-Page-Count');
            this.agentListData = response.json();

            if (this.agentListData.length == 0)
                this.noAgentToList = true;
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

        this.agentService.list(this.page, '&name=' + this.query).subscribe(items => {
            for (let item of items.json()) {
                this.agentListData.push(item);
            }

            this.loading = false;

            infiniteScroll.target.complete();
        });
    }

    /**
     * Select agent
     * @param m 
     */
    rowSelected(m) {
        this.modalCtrl.dismiss({ 'agent': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};//{ 'agents': this.agents };
        this.modalCtrl.dismiss(data);
    }
}
