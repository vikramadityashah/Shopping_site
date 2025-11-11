import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { Api } from '../../shared/api';
import { CommonModule } from '@angular/common';
import { product } from '../productModule';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-cart-page',
  imports: [CommonModule, RouterLink, ReactiveFormsModule, FormsModule],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage implements OnInit {

public totalamount:number=0;
public addressform = false;
showProduct:any = [];

user : FormGroup = new FormGroup({
  Email : new FormControl("",[Validators.required]),
  Name : new FormControl("",[Validators.required]),
  Address : new FormControl("",[Validators.required]),
  mobile : new FormControl(""),
})
constructor(private api:Api){}
ngOnInit(): void {
  this.api.product().subscribe((res)=>{
    this.showProduct = res;
    this.totalamount = this.api.totalcalculate();
  })
}

deleteItem(item:product){
this.api.removeitem(item);
}

empty(){
  this.api.removeallitem();
}

cancel(){
  this.addressform = false;
  this.user.reset();
}

onsumbit(){
  this.user.value;
  console.log( this.user.value);
  this.user.reset();
}

}
