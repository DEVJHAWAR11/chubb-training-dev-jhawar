import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject, combineLatest, distinctUntilChanged, map } from 'rxjs';

interface Supply {
  id: number;
  name: string;
  price: number;
}
interface OrderLine extends Supply {
  quantity: number;
}

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, CurrencyPipe],
  template: `
    <h1>Office supply cart</h1>
    @for (supply of supplies; track supply.id) {
      <button (click)="add(supply)">Add {{ supply.name }}</button>
    }
    <label>Filter order <input #query (input)="filter(query.value)"></label>
    @if (order$ | async; as order) {
      <ul>
        @for (line of order.visible; track line.id) {
          <li>{{ line.name }} × {{ line.quantity }}
            <button (click)="remove(line.id)" [attr.aria-label]="'Remove one ' + line.name">−1</button>
          </li>
        } @empty {
          <li>No matching order lines</li>
        }
      </ul>
      <p>Order total {{ order.total | currency:'INR' }}</p>
    }
  `,
})
export class App {
  readonly supplies: Supply[] = [
    { id: 1, name: 'Notebook', price: 120 },
    { id: 2, name: 'Desk tray', price: 280 },
    { id: 3, name: 'Label roll', price: 90 },
  ];
  private readonly lines = new BehaviorSubject<OrderLine[]>([]);
  private readonly query = new BehaviorSubject('');
  readonly order$ = combineLatest([this.lines, this.query.pipe(distinctUntilChanged())]).pipe(
    map(([lines, query]) => ({
      visible: lines.filter((line) => line.name.toLowerCase().includes(query)),
      total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    })),
  );

  filter(value: string) {
    this.query.next(value.trim().toLowerCase());
  }

  add(supply: Supply) {
    const lines = this.lines.value;
    const existing = lines.find((line) => line.id === supply.id);
    this.lines.next(existing
      ? lines.map((line) => line.id === supply.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...lines, { ...supply, quantity: 1 }]);
  }

  remove(id: number) {
    this.lines.next(this.lines.value
      .map((line) => line.id === id ? { ...line, quantity: line.quantity - 1 } : line)
      .filter((line) => line.quantity > 0));
  }
}
