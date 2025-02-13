import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreneauxListComponent } from './components/creneaux-list/creneaux-list.component';
import { CreneauDetailsComponent } from './components/creneau-details/creneau-details.component';
import { CreneauAddComponent } from './components/creneau-add/creneau-add.component';
import { ProfileComponent } from './components/profile/profile.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { UserComponent } from './components/user/user.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { PrintCreneauxComponent } from './components/print-creneaux/print-creneaux.component';
import { PrintLayoutComponent } from './components/print-layout/print-layout.component';
import { PrintCreneauxSansInfoComponent } from './components/print-creneaux-sans-info/print-creneaux-sans-info.component';
import { NoticeComponent } from './components/notice/notice.component';
import { LogoutComponent } from './components/logout/logout.component';
import { PrivacePolicyComponent } from './components/privace-policy/privace-policy.component';

const routes: Routes = [
  { path: '', redirectTo: 'creneaux', pathMatch: 'full' },
  { path: 'creneaux', component: CreneauxListComponent, children: [
    { path: '', component: NoticeComponent, outlet: 'notice' },
  ] },
  { path: 'creneau/:id', component: CreneauDetailsComponent },
  { path: 'creneaux/add', component: CreneauAddComponent },
  { path: 'confidentialite', component: PrivacePolicyComponent},
  { path: 'profile', component: ProfileComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'logout', component: LogoutComponent},
  { path: 'users', component: UserComponent },
  { path: 'profile/update', component: UserDetailsComponent },
  { path: 'reset-password/:token', component: ResetPasswordComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'print', outlet: 'print', component: PrintLayoutComponent, children: [
      { path: 'print-creneaux/:creneauxIds', component: PrintCreneauxComponent },
      { path: 'print-creneaux-sans-info/:creneauxIds', component: PrintCreneauxSansInfoComponent }
    ]
  },
  { path: '**', redirectTo: 'creneaux', pathMatch: 'full' }
]


@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {
  
 }
