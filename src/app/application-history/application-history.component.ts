import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-application-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './application-history.component.html',
  styleUrl: './application-history.component.css'
})
export class ApplicationHistoryComponent {
  fromDate: string = '';
  toDate: string = '';
  issueType: string = 'IPO';
  issueTypes: string[] = ['IPO', 'FPO', 'SME IPO'];

  constructor(private router: Router) {}

  showHistory() {
    console.log('Show history:', this.fromDate, this.toDate, this.issueType);
  }

  goBack() {
    this.router.navigate(['/apply-ipo']);
  }
}
