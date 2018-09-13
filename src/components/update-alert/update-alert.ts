import { Component, Output, EventEmitter } from '@angular/core';

/**
 * Display alert message to update app on new version availability 
 */
@Component({
    selector: 'update-alert',
    templateUrl: 'update-alert.html'
})
export class UpdateAlert {

    @Output() onRefresh: EventEmitter<any> = new EventEmitter();
    @Output() onClose: EventEmitter<any> = new EventEmitter();

    constructor() {
    }

    /**
     * Reload app 
     */
    refresh() {
        this.onRefresh.emit();
    }

    close() {
        this.onClose.emit();
    }
}