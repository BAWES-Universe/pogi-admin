import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(AgentViewPage)
    ],
})
export class AgentViewPageModule {}