import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-ipo-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ipo-details.component.html',
  styleUrl: './ipo-details.component.css'
})
export class IpoDetailsComponent implements OnInit {
  ipoName = 'AMAGI MEDIA LABS LIMITED';
  ipoSymbol = 'AMAGI';
  ipoType = 'IPO';

  lotSize = 41;
  bidLot = 1;
  startDate = '24 Apr 2026';
  endDate = '11 Jul 2026';
  faceValue = 1;
  minPrice = 1;
  maxPrice = 5;
  cutOffPrice = 5;

  investorData = [
    {
      investorName: 'Individual Investors , NRI , HUF',
      discount: 0,
      discountType: 'NoDiscount'
    }
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    window.scrollTo(0, 0);
    this.route.queryParamMap.subscribe(params => {
      const name = params.get('name');
      const type = params.get('type');
      if (name) {
        this.ipoName = name;
      }
      if (type) {
        this.ipoType = type;
      }
    });
  }

  goBack() {
    this.router.navigate(['/apply-ipo']);
  }

  applyNow() {
    this.router.navigate(['/ipo-form'], { queryParams: { mode: 'ipo' } });
  }
}
