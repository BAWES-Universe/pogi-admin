import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { AgentViewPage } from './agent-view';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        AgentViewPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(AgentViewPage)
    ],
})
export class AgentViewPageModule {}