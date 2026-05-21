import { Injectable }
from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable }
from 'rxjs';

@Injectable({
providedIn:'root'
})

export class ProdutosService{

url=
'https://fakestoreapi.com/products';

constructor(
private http:HttpClient
){}


buscarProdutos():
Observable<any>{

return this.http.get(
this.url
);

}

}