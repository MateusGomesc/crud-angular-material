import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estado, Municipio } from './govapi.models';

@Injectable({
  providedIn: 'root'
})
export class Govapi {
  baseUrl: string = 'https://servicodados.ibge.gov.br/api/v1'

  constructor(private http: HttpClient){}

  listarUFs() : Observable<Estado[]>{
    const path = '/localidades/estados'
    return this.http.get<Estado[]>(this.baseUrl + path)
  }

  listarMunicipios(uf: string) : Observable<Municipio[]>{
    const path = '/localidades/estados/' + uf + '/municipios'
    return this.http.get<Municipio[]>(this.baseUrl + path)
  }
}
