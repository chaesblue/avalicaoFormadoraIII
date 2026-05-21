import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,

  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent

} from '@ionic/angular/standalone';

import { ProdutosService }
from '../services/produtos';


@Component({

  selector:'app-tab3',

  templateUrl:'tab3.page.html',

  styleUrls:['tab3.page.scss'],

  imports:[

    CommonModule,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,

    IonButton,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent

  ]

})

export class Tab3Page {

  mostrar = false;

  produtos:any[] = [];


  constructor(
    private service:ProdutosService
  ){

    this.carregar();

  }


  carregar(){

    this.service
    .buscarProdutos()

    .subscribe(res=>{

      this.produtos=res;

    });

  }


  toggle(){

    this.mostrar=
    !this.mostrar;

  }

}