import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersComponent } from './users/users.component';
import { PgsComponent } from './pgs/pgs.component';
import { AdminComponent } from './admin/admin.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { RevenueComponent } from './revenue/revenue.component';



const routes: Routes = [
  { path:'', component: HomeComponent},

  {path:'login',component: LoginComponent},

  { path:'register', component:RegisterComponent },

{ path: 'dashboard', component: DashboardComponent },

{ path: 'user', component: UsersComponent },

{ path: 'admin', component: AdminComponent },

{ path: 'pgs', component: PgsComponent },

{  path: 'revenue', component:RevenueComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
