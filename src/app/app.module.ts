import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CreneauxListComponent } from './components/creneaux-list/creneaux-list.component';
import { CreneauDetailsComponent } from './components/creneau-details/creneau-details.component';
import { CreneauAddComponent } from './components/creneau-add/creneau-add.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProfileComponent } from './components/profile/profile.component';
import { httpInterceptorProviders } from './_helpers/auth.interceptor';
import { UserComponent } from './components/user/user.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { PrintLayoutComponent } from './components/print-layout/print-layout.component';
import { PrintCreneauxComponent } from './components/print-creneaux/print-creneaux.component';
import { PrintCreneauxSansInfoComponent } from './components/print-creneaux-sans-info/print-creneaux-sans-info.component';
import { NoticeComponent } from './components/notice/notice.component';
import { LogoutComponent } from './components/logout/logout.component';
import { PrivacePolicyComponent } from './components/privace-policy/privace-policy.component';

@NgModule({
  declarations: [
    AppComponent,
    CreneauxListComponent,
    CreneauDetailsComponent,
    CreneauAddComponent,
    LoginComponent,
    RegisterComponent,
    ProfileComponent,
    UserComponent,
    UserDetailsComponent,
    ResetPasswordComponent,
    ForgotPasswordComponent,
    PrintLayoutComponent,
    PrintCreneauxComponent,
    PrintCreneauxSansInfoComponent,
    NoticeComponent,
    LogoutComponent,
    PrivacePolicyComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [httpInterceptorProviders],
  bootstrap: [AppComponent]
})
export class AppModule { }
