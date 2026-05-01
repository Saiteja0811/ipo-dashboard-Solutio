import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-status-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-details.component.html',
  styleUrl: './status-details.component.css'
})
export class StatusDetailsComponent implements OnInit {
  ipoName = '';
  
  // Mock data for the details
  details = {
    applicationNo: 'APP-987654321',
    status: 'Non Allottee',
    appliedDate: '15 Feb 2026, 10:30 AM',
    bidQuantity: 1,
    bidPrice: 386,
    totalAmount: 38600,
    investorCategory: 'Retail',
    debitAccount: 'xxxx-xxxx-1234',
    upiRef: 'UPI1234567890'
  };

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    window.scrollTo(0, 0);
    // Get the name from the route param if we want, or mock it
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id === 'pngs') {
        this.ipoName = 'PNGS REVA DIAMOND JEWELLERY LIMITED';
      } else if (id === 'bharat') {
        this.ipoName = 'BHARAT COKING COAL LIMITED';
      } else {
        this.ipoName = 'IPO APPLICATION DETAILS';
      }
    });
  }

  goBack() {
    this.router.navigate(['/apply-ipo']);
  }
}
