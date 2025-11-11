
import { Component, OnInit } from '@angular/core';
import { Api } from '../../shared/api';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { product } from '../productModule';


@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  productData:any|product;
  showAdd:boolean = true;
  showRemove:boolean = false;

constructor(private api:Api,private activatedroute:ActivatedRoute){}

ngOnInit(): void {
   let productid = this.activatedroute.snapshot.paramMap.get('productid');
  //  console.log("product id is :",productid);
   productid && this.api.getProductById(productid).subscribe((res)=>{
    this.productData = res;
    console.log(res);
   })
}

addtocart(productData:product){
this.showAdd = false;
this.showRemove = true;
this.api.addtocart(productData);
}

remove(productData:product){
this.showAdd = true;
this.showRemove = false;
this.api.removeitem(productData);
}



}
