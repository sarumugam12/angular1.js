import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {
  @Output() urlChange = new EventEmitter<string>();
  open(url: string) { this.urlChange.emit(url); }
}
