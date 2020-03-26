import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { Conversation } from '../../../../models/conversation';
import { LoadingController, Events } from '@ionic/angular';
//service
import { ConversationService } from 'src/app/services/logged-in/conversation.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
    selector: 'page-conversation-list',
    templateUrl: './conversation-list.page.html',
    styleUrls: ['./conversation-list.page.scss'],
})
@PreLoad('ConversationViewPage')
export class ConversationListPage implements OnInit {

    public random_txt: string;
    public conversations: Conversation[];
    public pageCount = 0;
    public currentPage = 1;
    public loading: boolean = false;

    public query: string = ''; 

    public noConversationsToList: boolean = false; 
     
    public bgColorsAvailable: string[] = [
        "#39ca74",
        "#29bb9c",
        "#f19b2c",
        "#e54d42",
        "#3a99d8",
        "#f0c330",
    ];

    public showHeader: boolean = false;

    constructor(
        public _loadingCtrl: LoadingController,
        public events: Events,
        public router: Router,
        public imageErrorService: ImageErrorService,
        public _conversationService: ConversationService
    ) { 
    }

    /**
     * Recalculate design on page entrance
     */
    ngOnInit() {
        this.loadData();
    }

    search(ev) {
        this.currentPage = 1;
        this.query = ev.target.value;
        this.loadData(this.query);
    }

    /**
     * loading data
     */
    loadData(keyword = '') {
        this.loading = true;
        this.noConversationsToList = false; 

        this._conversationService.list(this.currentPage, keyword).subscribe(response => {
            this.loading = false;

            this.pageCount = response.headers.get('X-Pagination-Page-Count');
            this.currentPage = response.headers.get('X-Pagination-Current-Page');

            this.conversations = response.json();

            if(this.currentPage == 1 && this.conversations.length == 0) 
                this.noConversationsToList = true; 
        },
        () => { 
            this.loading = false; 
        });
    }

    /**
     * Method perform infinite scroll which
     * will load more data just like pagination
     */
    doInfinite(infiniteScroll) {

        if (this.currentPage >= this.pageCount) {
            return infiniteScroll.target.complete();
        }

        this.currentPage += 1;

        this.loading = true; 

        this._conversationService.list(this.currentPage).subscribe(items => {
            for (let item of items.json()) {
                this.conversations.push(item);
            }
            
            this.loading = false; 

            infiniteScroll.target.complete();            
        },
        error => { 
            this.loading = false;
            infiniteScroll.target.complete(); 
        });
    }

    /**
     * showing initials
     * @param candidate
     */
    initials(candidate) {
        if (!candidate.profile_photo) {
            let name = candidate.firstname + ' ' + candidate.lastname;
            let initials = name.match(/\b\w/g) || [];
            return ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();
        }
    }

    /**
     * open conversation detail page 
     * @param conversation 
     */
    detail(conversation) {
        this.router.navigate(['conversation-view', conversation.conversation_uuid]);
    }

    /**
     * showing initials color
     * @param candidate
     */
    initialsColor(candidate) {
        if (!candidate.profile_photo) {
            let name = candidate.firstname + ' ' + candidate.lastname;
            let initials = name.match(/\b\w/g) || [];
            let initialsFinal = ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();

            // get which color to use
            let colorNumber = (initialsFinal.charCodeAt(0)) % this.bgColorsAvailable.length;
            return this.bgColorsAvailable[colorNumber];
        }
    }
    
    onImageLoadError(candidate) {

        this.imageErrorService.create(
          candidate.candidate_uuid,
          candidate.profile_photo,
          'candidate'
        );
    
        candidate.profile_photo = null;
    }
}
