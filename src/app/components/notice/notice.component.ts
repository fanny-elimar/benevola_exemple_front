import { Component } from '@angular/core';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-notice',
  templateUrl: './notice.component.html',
  styleUrl: './notice.component.css'
})

export class NoticeComponent {

  isLoggedIn = false;

  constructor(private storageService: StorageService) { }

  ngOnInit(): void {
    // this.retrieveCreneauxWithUserStatus();
    this.isLoggedIn = this.storageService.isLoggedIn();
}
}
