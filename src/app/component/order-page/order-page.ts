import { Component, OnInit } from '@angular/core';
import { Api } from '../../shared/api';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-page',
  imports: [RouterLink],
  templateUrl: './order-page.html',
  styleUrl: './order-page.css'
})
export class OrderPage implements OnInit {
  public total : number = 0;
constructor(private api:Api,private router:Router){}
ngOnInit(): void {
    setTimeout(()=>{
  this.router.navigate(["/"])
  this.api.removeallitem();
    },10000)
 this.total = this.api.totalcalculate()
}
}
