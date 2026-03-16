import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  dashboardForm  = new FormGroup({
     pgs: new FormControl(120),
    admins: new FormControl(8),
    users: new FormControl(350),
    revenue: new FormControl(250000)
  });

  updateData(){

    console.log(this.dashboardForm.value);

  }

}
