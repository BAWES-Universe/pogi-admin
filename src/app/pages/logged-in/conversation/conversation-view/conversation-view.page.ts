import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from '../../../../../environments/environment';
//service
import { ConversationService } from 'src/app/services/logged-in/conversation.service';


@Component({
  selector: 'app-conversation-view',
  templateUrl: './conversation-view.page.html',
  styleUrls: ['./conversation-view.page.scss'],
})
export class ConversationViewPage implements OnInit {

  public emailGroups = [];//group messages by date

  public emailSubscription;

  public conversation_uuid;
  public loadingEmails: boolean = true;
  s3Domain;

  @ViewChild('content',{ read: true, static: false }) public content: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private _conversationService: ConversationService
  ) {
    this.s3Domain = environment.s3Domain;
  }

  ngOnInit() { }

  ionViewDidEnter() {
    this.conversation_uuid = this.route.snapshot.paramMap.get('conversation_uuid');

    this.initiateConversation();
  }

  ionViewWillLeave() {
    if (this.emailSubscription) {
      clearInterval(this.emailSubscription);
    }
  }

  /**
   * loading conversation
   */
  loadConversation(scrollToBottom = false) {
    this.loadData(scrollToBottom, false);
  }

  /**
   * Check new email
   */
  checkNewEmail(scrollToBottom) {
    this.loadConversation(scrollToBottom);
  }

  /**
   * loading conversation
   */
  initiateConversation(scrollToBottom = false) {
    this.loadingEmails = true;

    if (!this.emailSubscription) {
      this.emailSubscription = setInterval(_ => {
        this.emailSubscription = this.checkNewEmail(false);//no need to scroll every time
      }, 60 * 1000);
    }

    this.loadData(scrollToBottom, true);
  }

  /**
   * Make date readable by Safari
   * @param date
   */
  toDate(date) {
    if (date)
      return new Date(date.replace(/-/g, '/') + ' UTC');
  }

  loadData(scrollToBottom = false, loader = false) {

    if (loader) {
      this.loadingEmails = true;
    }

    this._conversationService.emails(this.conversation_uuid).subscribe(response => {

      this.loadingEmails = false;

      let emailGroups = {};

      for (let email of response) {

        let dateObject = new Date(email.email_created_at);

        let date = dateObject.getFullYear() + '-' + dateObject.getMonth() + '-' + dateObject.getDate();

        if (emailGroups[date]) {
          emailGroups[date].emails.push(email);
        } else {
          emailGroups[date] = {
            date: date,
            emails: [email]
          };
        }
      }

      this.emailGroups = Object.keys(emailGroups).map(k => emailGroups[k])

      if (scrollToBottom) {
        setTimeout(_ => {
          this.content.scrollToBottom();
        }, 100);
      }
    });
  }

  /**
   * view candidate detail page
   * @param candidate
   */
  viewCandidateDetail(candidate) {
    this.router.navigate(['candidate-view', candidate.candidate_uuid]);
  }

  /**
   * view agent detail page
   * @param agent
   */
  viewAgentDetail(agent) {
    this.router.navigate(['agent-view', agent.agent_uuid]);
  }
}
