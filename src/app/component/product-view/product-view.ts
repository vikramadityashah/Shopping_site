import { Component, OnInit } from '@angular/core';
import { Api } from '../../shared/api';
import { product } from '../productModule';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-product-view',
  imports: [CommonModule,RouterLink],
  templateUrl: './product-view.html',
  styleUrl: './product-view.css'
})
export class ProductView implements OnInit{
  data!: any|product[]
  constructor(private api:Api){}

ngOnInit(): void {
this.displayproduct();
}

displayproduct(){
  this.api.getProduct().subscribe(res=>{
   this.data = res;
   console.log(res);
  })
}

addtocart(item:product){
 this.api.addtocart(item);
}

remove(item:product){
  this.api.removeitem(item);
}


}
