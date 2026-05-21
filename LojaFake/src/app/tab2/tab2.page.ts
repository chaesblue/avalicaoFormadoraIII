import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {

  IonContent,
  IonButton,

  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,

  IonIcon

}

from '@ionic/angular/standalone';

import { ProdutosService }
from '../services/produtos';

import { addIcons }
from 'ionicons';

import {
cartOutline
}
from 'ionicons/icons';



@Component({

selector:'app-tab2',

templateUrl:'tab2.page.html',

styleUrls:['tab2.page.scss'],

standalone:true,

imports:[

CommonModule,

IonContent,
IonButton,

IonCard,
IonCardHeader,
IonCardTitle,
IonCardContent,

IonIcon

]

})

export class Tab2Page{

produtos:any[]=[];

indice=0;

carrinho:any[]=[];



constructor(

private service:
ProdutosService

){

addIcons({

'cart-outline':
cartOutline

});

this.carregar();

}



carregar(){

this.service
.buscarProdutos()

.subscribe(res=>{

this.produtos=res;

});

}



proximo(){

const atual =
this.produtos[this.indice];

const existe =
this.carrinho.some(
p => p.id === atual.id
);


if(!existe){

this.carrinho.push(
atual
);

}


if(

this.indice <
this.produtos.length-1

){

this.indice++;

}

}



anterior(){

if(
this.indice>0
){

this.indice--;

}

}

}