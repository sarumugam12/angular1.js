import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { SidebarComponent } from './sidebar/sidebar';
import { MainContentComponent } from './maincontent/maincontent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    SidebarComponent,
    MainContentComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  selectedUrl = '';

  updateUrl(newUrl: string) {
    this.selectedUrl = newUrl;
  }
}
