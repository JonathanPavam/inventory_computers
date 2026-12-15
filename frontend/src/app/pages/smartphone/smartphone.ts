import { Component } from '@angular/core';

export interface SmartphoneColumns {
id: number;
  name: string;
  external: boolean;
  number: string;
  model: string;
  mac: string;
  user: string;
  corporateAcess: boolean;
  mdm: number;
  signedAgreement: boolean;
}

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './smartphone.html',
  styleUrl: './smartphone.css',
})
export class Smartphone {
  filter = false;
  smartphone = false;

  defaultList: SmartphoneColumns[] = [
  {
    id: 1,
    name: 'Samsung Galaxy S23',
    external: false,
    number: '+55 11 98765-4321',
    model: 'SM-S911B',
    mac: '00:1B:44:11:3A:B7',
    user: 'ana.silva',
    corporateAcess: true,
    mdm: 1,
    signedAgreement: true,
  },
  {
    id: 2,
    name: 'iPhone 14 Pro',
    external: false,
    number: '+55 19 99123-4567',
    model: 'A2890',
    mac: 'A4:83:E7:29:1C:04',
    user: 'carlos.mendes',
    corporateAcess: true,
    mdm: 1,
    signedAgreement: true,
  },
  {
    id: 3,
    name: 'Motorola Edge 40',
    external: true,
    number: '+55 21 97654-3210',
    model: 'XT2303-2',
    mac: '3C:5A:B4:88:9F:12',
    user: 'fernanda.costa',
    corporateAcess: false,
    mdm: 0,
    signedAgreement: false,
  },
  {
    id: 4,
    name: 'iPhone 13',
    external: false,
    number: '+55 11 96543-2109',
    model: 'A2633',
    mac: 'F0:18:98:4D:7E:21',
    user: 'rodrigo.alves',
    corporateAcess: true,
    mdm: 2,
    signedAgreement: true,
  },
  ];

  filteredItens: SmartphoneColumns[] = [...this.defaultList];

  new = ''
  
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

  openNew(): void {
    this.smartphone = true;
  }

  toggleNew(): void {
    this.smartphone = !this.smartphone;
  }


  openModal(item: any): void {
    const modal = document.getElementById('details') as HTMLDialogElement;
    if (!modal) return;

    const populate = (id: string, valor: any) => {
      const el = document.getElementById(id);
      if (el) el.textContent = valor ?? '';
    };

  populate('infoId', item.id);
  populate('infoName', item.name);
  populate('infoExternal', item.external);
  populate('infoNumber', item.number);
  populate('infoSerie', item.serie);
  populate('infoModel', item.model);
  populate('infoMac', item.mac);
  populate('infoUser', item.user);
  populate('infoCorporateAcess', item.corporateAcess);
  populate('infoMdm', item.mdm);
  populate('infoSignedAgreement', item.signedAgreement);

    modal.showModal();
  }

  close(): void {
    this.smartphone = false;
    const modal = document.getElementById('details') as HTMLDialogElement;
    modal?.close();
  }

  edit() {}

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).id === 'details') {
      this.close();
    }
  }
}
