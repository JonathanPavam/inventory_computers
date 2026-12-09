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

  defaultList: ControlColumns[] = [];
  filteredItens: ControlColumns[] = [];

  filterDate ={
    dateOperator: 'IGUAL',
    dateValue: '',
    dateValueEnd: ''
  };




  //actions filter
    openNewCost(): void {
    this.cost = true;
  }

  openFilter(): void{
   this.filter = !this.filter;
  }

   toggleFilter(): void {
    this.filter = !this.filter;
  }

  closeFilter(): void {
    this.filter = false;
  }

  onFilterChange(field: keyof typeof this.filterDate, event: Event){
    const value = (event.target as HTMLInputElement | HTMLSelectElement).value;
    this.filterDate [field] = value;
    this.applyFilter();
  }

  applyFilter(){
    this.filteredItens = this.defaultList.filter((item: ControlColumns) => {
      if(!this.filterDate.dateValue) return true;

      const itemDate = new Date(item.data).toISOString().split('T')[0];
      const filterDate = this.filterDate.dateValue;

      switch(this.filterDate.dateOperator){
        case 'IGUAL':
            return itemDate == filterDate;
        case 'MAIOR':
            return itemDate > filterDate;
        case 'MENOR':
            return itemDate < filterDate;
        case 'ENTRE':
          if(this.filterDate.dateValueEnd) return itemDate >= filterDate
          return itemDate >= filterDate && itemDate <= this.filterDate.dateValueEnd;
        default:
          return true;
      }
    });
  }

  //values

  


}