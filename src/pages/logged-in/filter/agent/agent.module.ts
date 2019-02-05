import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { AgentPage } from './agent';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        AgentPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(AgentPage)
    ],
})
export class AgentPageModule {}