import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  static REPO_CLIENTES = "_CLIENTES"

  salvar(cliente: Cliente){
    const storage = this.obterStorage()
    storage.push(cliente)
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage))
  }

  pesquisarClientes(name: string): Cliente[]{
    const clientes = this.obterStorage()
    if(!name){
      return clientes
    }
    return clientes.filter(cliente => cliente.nome?.includes(name))
  }

  buscarClientePorId(id: string): Cliente | undefined{
    const clientes = this.obterStorage()
    return clientes.find(cliente => cliente.id === id)
  }

  atualizar(cliente: Cliente){
    const storage = this.obterStorage()
    storage.forEach(element => {
      if(element.id === cliente.id){
        Object.assign(element, cliente)
      }
    })
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage))
  }

  deletar(cliente: Cliente){
    const storage = this.obterStorage()
    const novaLista = storage.filter(element => element.id !== cliente.id)
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(novaLista))
  }

  obterStorage(): Cliente[]{
    const repoClientes = localStorage.getItem(ClienteService.REPO_CLIENTES)

    if(repoClientes){
      const clientes: Cliente[] = JSON.parse(repoClientes)
      return clientes
    }

    const clientes: Cliente[] = []
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes))
    return clientes
  }
}
