import { Component } from '@angular/core';
import { AlertController, LoadingController, ViewController } from 'ionic-angular';
//services
import { AgentService } from '../../../../providers/logged-in/agent.service';

@Component({
    selector: 'page-agent',
    templateUrl: 'agent.html'
})
export class AgentPage {

    public agentListData: any[] = [];
    private page: number = 1;
    public totalPage = 0;
    private query: string = '';

    public noAgentToList: boolean = false;

    public loading: boolean = false;

    constructor(
        private agentService: AgentService,
        private _viewCtrl: ViewController,
        private _alertCtrl: AlertController,
        public loadingCtrl: LoadingController
    ) {
    }

    ionViewDidEnter() {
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
            return infiniteScroll.complete();
        }

        this.page += 1;
        this.agentService.list(this.page, '&name=' + this.query).subscribe(items => {
            for (let item of items.json()) {
                this.agentListData.push(item);
            }
            infiniteScroll.complete();
        });
    }

    /**
     * Select agent
     * @param m 
     */
    rowSelected(m) {
        
        //if from algolia 
        if(m.objectID)
            m.agent_id = m.objectID;

        this._viewCtrl.dismiss({ 'agent': m });
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};//{ 'agents': this.agents };
        this._viewCtrl.dismiss(data);
    }
}
