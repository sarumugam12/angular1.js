import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeUrlPipe } from '../safe-url-pipe';

@Component({
  selector: 'app-maincontent',
  standalone: true,
  imports: [CommonModule, SafeUrlPipe],
  templateUrl: './maincontent.html'
})
export class MainContentComponent {
  @Input() url = '';
}
