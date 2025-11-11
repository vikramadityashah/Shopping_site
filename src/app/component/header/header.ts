import { Component, OnInit } from '@angular/core';
import { Api } from '../../shared/api';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  constructor(private api:Api){}

  public cartitems :number =  0;

ngOnInit(): void {
   this.api.product().subscribe((res)=>{
    this.cartitems = res.length;
   }) 
}
}
