import { Component } from '@angular/core';

export interface ControlColumns {
  id: number;
  solicitacao: string;
  cpnj: string;
  tipo: string;
  data: string | Date;
}

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.html',
  styleUrl: './control.css',
})
export class Control {
  filter = false;
  cost = false;

  defaultList: ControlColumns[] = [
    {
      id: 1,
      solicitacao: 'SOL-2026-001',
      cpnj: '12.345.678/0001-90',
      tipo: 'PROJETO',
      data: '2026-10-15'
    },
    {
      id: 2,
      solicitacao: 'SOL-2026-002',
      cpnj: '98.765.432/0001-10',
      tipo: 'DEMANDA',
      data: '2026-11-03'
    },
    {
      id: 3,
      solicitacao: 'SOL-2026-003',
      cpnj: '45.678.912/0001-34',
      tipo: 'ANUAL',
      data: '2026-11-20'
    },
    {
      id: 4,
      solicitacao: 'SOL-2026-004',
      cpnj: '12.345.678/0001-90',
      tipo: 'DEMANDA',
      data: '2026-12-05'
    },
    {
      id: 5,
      solicitacao: 'SOL-2026-005',
      cpnj: '33.222.111/0001-55',
      tipo: 'PROJETO',
      data: '2026-12-12'
    }
  ];

  filteredItens: ControlColumns[] = [...this.defaultList];

  filterDate = {
    dateOperator: 'IGUAL',
    dateValue: '',
    dateValueEnd: ''
  };

  newCost = { tipo: '', request: '', enterprise: '', cnpj: '', date: '', valueStart: '', value: 0 };

  //actions filter
  filterOpen() {
    this.filter = true;
  }

  toggleFilter(): void {
    this.filter = !this.filter;
  }

  closeFilter(): void {
    this.filter = false;
  }

  filterValue = {
    valueStart: '',
    valueEnd: ''
  };

  openNewCost(): void {
    this.cost = true;
  }

  toggleNewCost(): void {
    this.cost = !this.cost;
  }

  onFilterChange(field: keyof typeof this.filterDate, event: Event) {
    const value = (event.target as HTMLInputElement | HTMLSelectElement).value;
    this.filterDate[field] = value;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredItens = this.defaultList.filter((item: ControlColumns) => {
      if (!this.filterDate.dateValue) return true;

      const itemDate = new Date(item.data).toISOString().split('T')[0];
      const filterDate = this.filterDate.dateValue;

      switch (this.filterDate.dateOperator) {
        case 'IGUAL':
          return itemDate == filterDate;
        case 'MAIOR':
          return itemDate > filterDate;
        case 'MENOR':
          return itemDate < filterDate;
        case 'ENTRE':
          if (!this.filterDate.dateValueEnd) return itemDate >= filterDate;
          return itemDate >= filterDate && itemDate <= this.filterDate.dateValueEnd;
        default:
          return true;
      }
    });
  }

  //actions cost
  openModal(item: any): void {
    const modal = document.getElementById('costDetails') as HTMLDialogElement;
    if (!modal) return;

    const preencher = (id: string, valor: any) => {
      const el = document.getElementById(id);
      if (el) el.textContent = valor ?? '';
    };

    preencher('titleCost', item.solicitacao);
    preencher('infoRequest', item.solicitacao);
    preencher('infoType', item.tipo);
    preencher('infoCNPJ', item.cpnj);
    preencher('infoDate', item.data);
    preencher('infoValue', item.valor);
    preencher('infoInvoiceNumber', item.notaFiscal);
    preencher('infoRequests', item.solicitacoes);

    modal.showModal();
  }

  closeCost(): void {
    this.cost = false;
    const modal = document.getElementById('costDetails') as HTMLDialogElement;
    modal?.close();
  }

  editCost() {}
  newCont() {}

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).id === 'costDetails') {
      this.closeCost();
    }
  }
}
