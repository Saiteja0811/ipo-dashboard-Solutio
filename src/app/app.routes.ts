import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ApplyIpoComponent } from './apply-ipo/apply-ipo.component';
import { IpoFormComponent } from './ipo-form/ipo-form.component';
import { StatusDetailsComponent } from './status-details/status-details.component';
import { InvestorDetailsComponent } from './investor-details/investor-details.component';
import { ApplicationHistoryComponent } from './application-history/application-history.component';
import { IpoDetailsComponent } from './ipo-details/ipo-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'apply-ipo', pathMatch: 'full' },  // 👈 change here
  { path: 'apply-ipo', component: ApplyIpoComponent },
  { path: 'ipo-form', component: IpoFormComponent },
  { path: 'status-details/:id', component: StatusDetailsComponent },
  { path: 'application-history', component: ApplicationHistoryComponent },
  { path: 'ipo-details', component: IpoDetailsComponent },
  { path: 'investor-details', component: InvestorDetailsComponent },
  { path: '**', redirectTo: 'apply-ipo' }  // 👈 also update this
];
