import { Component, OnInit } from '@angular/core';

export interface ComputerColumns {
  id: number;
  nome: string;
  usuario: UsuarioMock;
  dominio: string;
  modelo: string;
  tipo: string;
  processador: string;
  ram: string;
  mac: string;
  armazenamento: string;
  windows: string;
  chaveWindows: string;
  office: string;
  chaveOffice: string;
  antivirus: string;
  status: string;
}

export interface Departamento {
  id: number;
  nome: string;
}

export interface UsuarioMock {
  id: number;
  nome: string;
  login: string;
  departamento: string;
}

@Component({
  selector: 'app-computer',
  standalone: true,
  imports: [],
  templateUrl: './computer.html',
  styleUrl: './computer.css',
})
export class Computer implements OnInit {
  filterModalOpen = false;
  newModalOpen = false;
  searchTerm = '';

  filters = {
    status: '',
    tipo: '',
    departamento: '',
  };

  newComputer = this.getEmptyComputer();

  departamentos: Departamento[] = [
    { id: 1, nome: 'Financeiro' },
    { id: 2, nome: 'Diretoria' },
    { id: 3, nome: 'Comercial' },
    { id: 4, nome: 'Produção / PCP' },
    { id: 5, nome: 'TI' },
  ];

  usuariosMock: UsuarioMock[] = [
    { id: 1, nome: 'Ana Silva', login: 'ana.silva', departamento: 'Financeiro' },
    { id: 2, nome: 'Carlos Mendes', login: 'carlos.mendes', departamento: 'Diretoria' },
    { id: 3, nome: 'Mariana Costa', login: 'mariana.costa', departamento: 'Comercial' },
    { id: 4, nome: 'Operador PCP', login: 'operador.pcp', departamento: 'Produção / PCP' },
    { id: 5, nome: 'Jonathan Pavam', login: 'jonathan.pavam', departamento: 'TI' },
  ];

  computerColumns: ComputerColumns[] = [
    {
      id: 1,
      nome: 'DESKTOP-FIN01',
      usuario: this.usuariosMock[0],
      dominio: 'EMPRESA.LOCAL',
      modelo: 'Dell OptiPlex 3080',
      tipo: 'Desktop',
      processador: 'Intel Core i5-10500',
      ram: '16GB DDR4',
      mac: '00:1A:2B:3C:4D:5E',
      armazenamento: 'SSD 256GB NVMe',
      windows: 'Windows 11 Pro 23H2',
      chaveWindows: 'W269N-WFGWX-YVC9B-4J6C9-T83GX',
      office: 'Microsoft 365 Apps',
      chaveOffice: 'Licença Digital (Conta)',
      antivirus: 'Kaspersky Endpoint Security',
      status: 'Desativado',
    },
    {
      id: 2,
      nome: 'NOTE-DIR03',
      usuario: this.usuariosMock[1],
      dominio: 'EMPRESA.LOCAL',
      modelo: 'Lenovo ThinkPad T14',
      tipo: 'Notebook',
      processador: 'Intel Core i7-1165G7',
      ram: '16GB DDR4',
      mac: 'A4:83:E7:19:4B:20',
      armazenamento: 'SSD 512GB NVMe',
      windows: 'Windows 11 Pro 23H2',
      chaveWindows: 'MH37W-N47XK-V7XM9-C7227-GCQG9',
      office: 'Office LTSC Professional Plus 2021',
      chaveOffice: 'FXYTK-NJJ8C-GB6DW-3DYQT-6F7TH',
      antivirus: 'Kaspersky Endpoint Security',
      status: 'Ativo',
    },
    {
      id: 3,
      nome: 'DESKTOP-COM02',
      usuario: this.usuariosMock[3],
      dominio: 'EMPRESA.LOCAL',
      modelo: 'HP ProDesk 400 G7',
      tipo: 'Desktop',
      processador: 'Intel Core i5-10400',
      ram: '8GB DDR4',
      mac: '3C:52:82:9F:11:08',
      armazenamento: 'SSD 240GB SATA',
      windows: 'Windows 10 Pro 22H2',
      chaveWindows: 'NPPR9-FWDCX-D2C8J-H872K-2YT43',
      office: 'Office Home & Business 2019',
      chaveOffice: 'NMMKJ-6RK4F-KMJVX-8D9MJ-6MWKP',
      antivirus: 'Windows Defender',
      status: 'Ativo',
    },
    {
      id: 4,
      nome: 'DESKTOP-PCP01',
      usuario: this.usuariosMock[4],
      dominio: 'WORKGROUP',
      modelo: 'Dell Vostro 3681',
      tipo: 'Desktop',
      processador: 'Intel Core i3-10100',
      ram: '8GB DDR4',
      mac: 'D8:9E:F3:44:7A:91',
      armazenamento: 'SSD 256GB SATA',
      windows: 'Windows 10 Pro 22H2',
      chaveWindows: 'OEM (BIOS)',
      office: 'LibreOffice 24.2',
      chaveOffice: 'N/A',
      antivirus: 'Kaspersky Endpoint Security',
      status: 'Ativo',
    },
  ];

  selectedComputer: ComputerColumns | null = null;
  filteredComputers: ComputerColumns[] = [];

  ngOnInit(): void {
    this.filteredComputers = [...this.computerColumns];
  }

  openDetailsModal(computer: ComputerColumns): void {
    this.selectedComputer = computer;
  }

  closeDetailsModal(): void {
    this.selectedComputer = null;
  }

  openModal(item: any): void {
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;
    if (!modal) return;

    const preencher = (id: string, valor: any) => {
      const el = document.getElementById(id);
      if (el) el.textContent = valor ?? '';
    };

    preencher('titleModal', item.nome);
    preencher('infoDominio', item.dominio);
    preencher('infoModelo', item.modelo);
    preencher('infoProcessador', item.processador);
    preencher('infoRam', item.ram);
    preencher('infoArmazenamento', item.armazenamento);
    preencher('infoMac', item.mac);
    preencher('infoChaveWindows', item.chaveWindows);
    preencher('infoOffice', item.office);
    preencher('infoChaveOffice', item.chaveOffice);
    preencher('infoAntivirus', item.antivirus);

    modal.showModal();
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.applyFilters();
  }

  onFilterChange(field: 'status' | 'tipo' | 'departamento', event: Event): void {
    this.filters[field] = (event.target as HTMLSelectElement).value;
  }

  applyFilters(): void {
    const term = this.searchTerm.toLowerCase().trim();

    this.filteredComputers = this.computerColumns.filter(item => {
      const matchesSearch =
        !term ||
        item.nome.toLowerCase().includes(term) ||
        item.usuario.nome.toLowerCase().includes(term) ||
        item.usuario.departamento.toLowerCase().includes(term);

      const matchesStatus =
        !this.filters.status ||
        item.status.toUpperCase() === this.filters.status.toUpperCase();

      const matchesTipo =
        !this.filters.tipo ||
        item.tipo.toLowerCase() === this.filters.tipo.toLowerCase();

      const matchesDepartamento =
        !this.filters.departamento ||
        item.usuario.departamento === this.filters.departamento;

      return matchesSearch && matchesStatus && matchesTipo && matchesDepartamento;
    });

    this.closeFilterModal();
  }

  clearFilters(): void {
    this.filters = { status: '', tipo: '', departamento: '' };
    this.applyFilters();
  }

  openFilterModal(): void {
    this.filterModalOpen = true;
  }

  toggleFilterModal(): void {
    this.filterModalOpen = !this.filterModalOpen;
  }

  closeFilterModal(): void {
    this.filterModalOpen = false;
  }

  closeModal(): void {
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;
    modal?.close();
  }

  editComputer(): void {
    const modal = document.getElementById('modalDetails') as HTMLDialogElement;
    modal?.close();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).id === 'modalDetails') {
      this.closeModal();
      this.editComputer();
    }
  }

  private getEmptyComputer() {
    return {
      nome: '',
      usuario: '',
      departamento: '',
      status: 'Disponível',
      tipo: 'Desktop',
      modelo: '',
      dominio: 'FERNANDEZ',
      processador: '',
      ram: '',
      armazenamento: '',
      mac: '',
      windows: '',
      chaveWindows: '',
      office: '',
      chaveOffice: '',
      antivirus: '',
    };
  }

  openNewModal(): void {
    this.newComputer = this.getEmptyComputer();
    this.newModalOpen = true;
  }

  closeNewModal(): void {
    this.newModalOpen = false;
  }

  onNewComputerChange(field: keyof ReturnType<Computer['getEmptyComputer']>, event: Event): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    this.newComputer[field] = target.value;
  }

  saveNewComputer(): void {
    if (!this.newComputer.nome.trim()) {
      alert('Informe o nome (hostname) do computador.');
      return;
    }

    const nextId =
      this.computerColumns.length > 0
        ? Math.max(...this.computerColumns.map(c => c.id)) + 1
        : 1;

    const nomeUsuario = this.newComputer.usuario.trim() || 'Sem usuário';

    const created: ComputerColumns = {
      id: nextId,
      nome: this.newComputer.nome,
      status: this.newComputer.status,
      tipo: this.newComputer.tipo,
      modelo: this.newComputer.modelo,
      dominio: this.newComputer.dominio,
      processador: this.newComputer.processador,
      ram: this.newComputer.ram,
      armazenamento: this.newComputer.armazenamento,
      mac: this.newComputer.mac,
      windows: this.newComputer.windows,
      chaveWindows: this.newComputer.chaveWindows,
      office: this.newComputer.office,
      chaveOffice: this.newComputer.chaveOffice,
      antivirus: this.newComputer.antivirus,
      usuario: {
        id: nextId,
        nome: nomeUsuario,
        login: nomeUsuario.toLowerCase().replace(/\s+/g, '.'),
        departamento: this.newComputer.departamento || 'TI',
      },
    };

    this.computerColumns = [...this.computerColumns, created];
    this.applyFilters();
    this.closeNewModal();
  }
}
