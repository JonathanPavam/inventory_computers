import { Component } from '@angular/core';

export interface ControlColumns {
  id: number;
  solicitacao: string;
  cpnj: string;
  tipo: string;
}

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.html',
  styleUrl: './control.css',
})
export class Control {

controlColumns: ControlColumns[] = [
  {id: 1, solicitacao: 'Solicitação de compra de notebook', cpnj: '12.345.678/0001-90', tipo: 'Compra'},
  {id: 2, solicitacao: 'Solicitação de manutenção de desktop', cpnj: '98.765.432/0001-12', tipo: 'Manutenção'},
  {id: 3, solicitacao: 'Solicitação de atualização de software', cpnj: '56.789.012/0001-34', tipo: 'Atualização'},
  {id: 4, solicitacao: 'Solicitação de substituição de periféricos', cpnj: '23.456.789/0001-56', tipo: 'Substituição'},
  {id: 5, solicitacao: 'Solicitação de instalação de antivírus', cpnj: '67.890.123/0001-78', tipo: 'Instalação'},
]
openModal(item: any) {
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;

    console.log('Item selecionado:', item);
    console.log('Modal encontrado:', modal);

    modal.showModal();
}

openNewModal(){
    console.log('Abrir modal/form cadastro')
  }
    closeModal(){
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;
    modal?.close();
  }

  editControl(){
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;
    modal?.close();
  }

    onBackdropClick(event: MouseEvent): void {
  if ((event.target as HTMLElement).id === 'modalDetails') {
    this.closeModal();
    this.editControl();
  }
}
}