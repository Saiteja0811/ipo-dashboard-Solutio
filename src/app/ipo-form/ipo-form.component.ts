import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-ipo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ipo-form.component.html',
  styleUrl: './ipo-form.component.css'
})
export class IpoFormComponent implements OnInit {
  currentStep = 1;
  pageMode: 'ipo' | 'asba' = 'ipo';
  pageTitle = 'Apply for Equity IPOs';

  // ASBA registration fields
  registrationFor: 'self' | 'minor' = 'self';
  customerIds = ['Birmati - 28827482'];
  selectedCustomerId = this.customerIds[0];
  depositoryNames = ['NSDL', 'CDSL'];
  selectedDepository = '';
  pan = 'XXXX8925';
  nickname = '';
  investorEmail = '3915XXXXXXXXXXXX';
  mobileNumber = 'XXXXXX8925';
  accountBalance = 'Rupee -98.03 (Balance)';

  // Minor registration fields
  minorName = '';
  minorDob = '';
  guardianName = '';
  guardianRelation = '';
  guardianPan = '';

  // Form Data
  investorName = 'Birmati - 28827482';

  investorCategories = ['Individual Investors , NRI , HUF'];
  selectedInvestorCategory = this.investorCategories[0];

  debitAccounts = ['XXXXXXXXXX0826'];
  selectedDebitAccount = this.debitAccounts[0];

  acceptedTerms = false;
  bidQuantity = 41;
  bidPrice = 5;
  isCutOff = true;

  // Static Data from mock
  bidDetails = {
    company: 'AMAGI MEDIA LABS LIMITED',
    issueSize: '1000000000',
    lotSize: 41,
    priceRange: '1 - 5',
    biddingDates: '24 Apr 2026 - 11 Jul 2026',
    cutOffPrice: 5,
    discount: 0
  };

  applicationNumber = '';

  // Static Data from mock
  // bidDetails = {
  //   company: 'ICL FINCORP LIMITED',
  //   issueSize: '1000000000',
  //   lotSize: 1,
  //   priceRange: '1000 - 1000',
  //   biddingDates: '10 Apr 2026 - 24 Apr 2026',
  //   cutOffPrice: 1000
  // };

  // applicationNumber = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    window.scrollTo(0, 0);
    this.route.queryParamMap.subscribe(params => {
      const mode = params.get('mode');
      if (mode === 'asba') {
        this.pageMode = 'asba';
        this.pageTitle = 'ASBA Registration';
      } else {
        this.pageMode = 'ipo';
        this.pageTitle = 'Apply for Debt IPOs';
      }
    });
  }

  formatBiddingDates(dates: string): string {
    const parts = dates.split(' - ');
    if (parts.length === 2) {
      const p1 = parts[0].split(' ');
      const p2 = parts[1].split(' ');
      if (p1.length >= 3 && p2.length >= 3) {
        return `${p1[0]}<br>${p1[1]}<br>${p1[2]} -<br>${p2[0]}<br>${p2[1]}<br>${p2[2]}`;
      }
    }
    return dates;
  }

  goBack() {
    if (this.currentStep > 1) {
      this.currentStep--;
    } else {
      this.router.navigate(['/apply-ipo']);
    }
  }

  proceed() {
    if (this.currentStep === 1 && this.acceptedTerms) {
      this.currentStep = 2;
      window.scrollTo(0, 0);
    } else if (this.currentStep === 2) {
      this.applicationNumber = 'APP-' + Math.floor(10000000 + Math.random() * 90000000);
      this.currentStep = 3;
      window.scrollTo(0, 0);
    }
  }

  increaseQuantity() {
    this.bidQuantity += 1;
  }

  decreaseQuantity() {
    if (this.bidQuantity > 1) {
      this.bidQuantity -= 1;
    }
  }

  get totalAmount(): number {
    return this.bidQuantity * this.bidPrice;
  }

  finish() {
    this.router.navigate(['/apply-ipo']);
  }
}
