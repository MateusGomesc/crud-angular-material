import { Component, OnInit, inject } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatCardModule } from '@angular/material/card'
import { FormsModule } from '@angular/forms'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button'
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask'
import { MatSnackBar } from '@angular/material/snack-bar'
import { Govapi } from '../govapi.service';
import { Estado, Municipio } from '../govapi.models';
import { MatSelectChange, MatSelectModule } from '@angular/material/select'


@Component({
  selector: 'app-cadastro',
  imports: [
    FlexLayoutModule, 
    MatCardModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatIconModule, 
    MatButtonModule,
    NgxMaskDirective,
    MatSelectModule
  ],
  providers: [
    provideNgxMask()
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})
export class Cadastro implements OnInit {
  cliente: Cliente = Cliente.newCliente()
  atualizando: boolean = false
  snack: MatSnackBar = inject(MatSnackBar)
  estados: Estado[] = []
  municipios: Municipio[] = []

  constructor(
    private service: ClienteService, 
    private route: ActivatedRoute, 
    private router: Router, 
    private govApiService: Govapi
  ){}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((query: any) => {
      const params = query['params']
      const id = params['id']

      if(id){
        let clienteEncontrado = this.service.buscarClientePorId(id)

        if(clienteEncontrado){
          this.atualizando = true
          this.cliente = clienteEncontrado
          if(this.cliente.uf){
            const event = { value: this.cliente.uf }
            this.carregarMunicipios(event as MatSelectChange)
          }
        }
      }
    })

    this.carregarUFs()
  }

  carregarUFs(){
    this.govApiService.listarUFs().subscribe({
      next: listaEstados => this.estados = listaEstados,
      error: erro => console.error("Erro ao carregar os estados: " + erro)
    })
  }

  carregarMunicipios(event: MatSelectChange){
    const ufSelecionada = event.value
    this.govApiService.listarMunicipios(ufSelecionada).subscribe({
      next: listaMunicipios => this.municipios = listaMunicipios,
      error: erro => console.error('Erro ao carregar os municipios: ' + erro)
    })
  }

  salvar(){
    if(!this.atualizando){
      this.service.salvar(this.cliente)
      this.cliente = Cliente.newCliente()
      this.mostrarMensagem("Salvo com sucesso!")
    }
    else{
      this.service.atualizar(this.cliente)
      this.router.navigate(['/consulta'])
      this.mostrarMensagem("Atualizado com sucesso!")
    }
  }

  mostrarMensagem(mensagem: string){
    this.snack.open(mensagem, "Ok")
  }
}
