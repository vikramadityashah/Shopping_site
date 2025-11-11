import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { product } from '../component/productModule';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {

  public cartitemlist : any = [];
  public productlist = new BehaviorSubject<any>([]);
  constructor(private http:HttpClient){}

  getProduct(){
    return this.http.get<product[]>("https://dummyjson.com/products")
  }

getProductById(id: string) {
  return this.http.get(`https://dummyjson.com/products/${id}`);
}

addtocart(data:product){
  this.cartitemlist.push(data);
  this.productlist.next(this.cartitemlist);
  console.log(this.cartitemlist)
}

product(){
  return this.productlist.asObservable();
}

removeitem(data:product){
this.cartitemlist.map((a:product,index:product)=>{
  if(data.id ===a.id){
    this.cartitemlist.splice(index,1)
  }
})
this.productlist.next(this.cartitemlist);
}

totalcalculate(){
let total = 0;
this.cartitemlist.map((a:any)=>{
total += a.price;
})
return total;
}

removeallitem(){
  this.cartitemlist = [];
  this.productlist.next(this.cartitemlist);
}

}
