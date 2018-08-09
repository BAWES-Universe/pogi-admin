import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { AgentListPage } from './agent-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        AgentListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(AgentListPage)
    ],
})
export class AgentListPageModule {}