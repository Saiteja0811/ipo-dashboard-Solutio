import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-investor-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './investor-details.component.html',
  styleUrl: './investor-details.component.css'
})
export class InvestorDetailsComponent {
  investorRecords = [
    {
      name: 'Sam Patil',
      depository: 'NSDL',
      dpId: '12345678',
      clientId: 'CLT-987654',
      pan: 'ABCDE1234F',
      email: 'sam.patil@example.com',
      mobile: '+91 98765 43210'
    }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/apply-ipo']);
  }

  addAsbaRegistration() {
    this.router.navigate(['/ipo-form'], { queryParams: { mode: 'asba' } });
  }
}
