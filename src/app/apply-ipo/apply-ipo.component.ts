import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

export interface IpoDetails {
  name: string;
  minPrice: number;
  maxPrice: number;
  startDate: string;
  endDate: string;
}

export interface ApplicationStatus {
  name: string;
  bidPrice: number;
  endDate: string;
  status: string;
  issueType: string;
}

export interface ServiceItem {
  id: 'investor' | 'asba' | 'history';
  title: string;
  summary: string;
  features: string[];
  buttonText: string;
  icon: string;
}

@Component({
  selector: 'app-apply-ipo',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './apply-ipo.component.html',
  styleUrl: './apply-ipo.component.css'
})
export class ApplyIpoComponent {
  activeTab: 'ONGOING' | 'STATUS' | 'SERVICES' = 'ONGOING';
  issueTypes: string[] = ['IPO', 'FPO', 'NCD', 'Right Issue', 'REIT', 'Invit'];
  selectedIssueType: string = this.issueTypes[0];

  ipoList: IpoDetails[] = [
    {
      name: 'ADISOFT TECHNOLOGIES LIMITED',
      minPrice: 163,
      maxPrice: 172,
      startDate: '23 Apr 2026',
      endDate: '27 Apr 2026'
    }
  ];

  statusList: ApplicationStatus[] = [
    {
      name: 'PNGS REVA DIAMOND JEWELLERY LIMITED',
      bidPrice: 386,
      endDate: '26 Feb 2026',
      status: 'Non Allote',
      issueType: 'IPO'
    },
    {
      name: 'BHARAT COKING COAL LIMITED',
      bidPrice: 23,
      endDate: '13 Jan 2026',
      status: 'Non Allote',
      issueType: 'NCD'
    },
    {
      name: 'GUJARAT KIDNEY',
      bidPrice: 114,
      endDate: '24 Dec 2025',
      status: 'Non Allote',
      issueType: 'FPO'
    }
  ];

  get filteredStatusList() {
    return this.statusList.filter(item => item.issueType === this.selectedIssueType);
  }

  servicesList: ServiceItem[] = [
    {
      id: 'investor',
      title: 'Investor Details',
      summary: 'Review and update your investor profile, KYC status and demat account details.',
      features: ['View investor information', 'Track KYC status', 'Update demat account'],
      buttonText: 'View Details',
      icon: '👤'
    },
    {
      id: 'asba',
      title: 'ASBA Registration',
      summary: 'Register for ASBA to participate in IPO bidding with secure banking authorization.',
      features: ['Complete ASBA registration', 'Verify UPI/Bank mandate', 'Apply with one click'],
      buttonText: 'Register Now',
      icon: '📝'
    },
    {
      id: 'history',
      title: 'Application History',
      summary: 'Track your past IPO applications, allotment status and application summaries.',
      features: ['View previous applications', 'Check allotment status', 'Download transaction records'],
      buttonText: 'View History',
      icon: '📄'
    }
  ];

  currentPage: number = 1;
  totalPages: number = 1;
  showAsbaModal: boolean = false;

  constructor(private router: Router) {}

  switchTab(tab: 'ONGOING' | 'STATUS' | 'SERVICES') {
    this.activeTab = tab;
  }

  viewDetails(ipo: IpoDetails) {
    this.router.navigate(['/ipo-details'], { queryParams: { name: ipo.name, type: 'IPO' } });
  }

  applyIpo(ipo: IpoDetails) {
    this.router.navigate(['/ipo-form'], { queryParams: { mode: 'ipo' } });
  }

  statusEnquiry(app: ApplicationStatus) {
    console.log('Status enquiry for:', app.name);
  }

  openService(service: ServiceItem) {
    switch (service.id) {
      case 'asba':
        this.openAsbaModal();
        break;
      case 'history':
        this.router.navigate(['/application-history']);
        break;
      case 'investor':
        this.router.navigate(['/investor-details']);
        break;
      default:
        console.log('Opening service:', service.title);
        break;
    }
  }

  registerAsba() {
    this.openAsbaModal();
  }

  openAsbaModal() {
    this.showAsbaModal = true;
  }

  closeAsbaModal() {
    this.showAsbaModal = false;
  }

  applyAsba() {
    this.closeAsbaModal();
    this.router.navigate(['/ipo-form'], { queryParams: { mode: 'asba' } });
  }
}
