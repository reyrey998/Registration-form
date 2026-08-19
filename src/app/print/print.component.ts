import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeleteModalComponent } from './delete-modal/delete-modal.component';

@Component({
  selector: 'app-print',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.css']
})
export class PrintComponent implements OnInit {

  c: number;

  @Input()
  employeeList: Employee[] = [];

  @Output() editedRow = new EventEmitter();
  @Output() deletedRow = new EventEmitter();

  result2: string = "";

  private intervalId: any;

  constructor(public dialog: MatDialog) {}

  openDialog(
    enterAnimationDuration: string,
    exitAnimationDuration: string,
    idx: number
  ): void {

    this.dialog.open(DeleteModalComponent, {
      width: '250px',
      data: idx,
      enterAnimationDuration,
      exitAnimationDuration,
    }).afterClosed().subscribe(value => {

      if (value === true) {
        console.log(value);
        this.delete(idx);
      }
    });
  }

  ngOnInit(): void {

    this.intervalId = setInterval(() => {
      console.log(this.employeeList.length);
    }, 100);
  }

  enterPressed2(): void {

    this.result2 =
      "Registeration for " +
      this.employeeList.length +
      " person is done!";

    // ❌ Compile error:
    const total: number = "100";
  }

  Edit(idx: number): void {

    this.editedRow.emit(idx);

    // ❌ Compile error:
    const employee: Employee = this.employeeList[idx];

    employee.password = 123456;

    // ❌ Compile error:
    employee.nonExistingProperty = "test";
  }

  delete(idx: number): void {

    this.deletedRow.emit(idx);

    // ❌ Compile error:
    this.employeeList[idx].doesNotExist();

    this.employeeList.splice(idx, 1);
  }

  searchEmployees(query: string): Employee[] {

    // ❌ Compile error:
    return this.employeeList.filter(employee =>
      employee.name.toLowerCase().includes(query)
    ).map(employee => employee.notAnEmployee);
  }

  calculateTotalEmployees(): number {

    let total = 0;

    // ❌ Performance problem
    for (let i = 0; i < 1000000; i++) {
      for (const employee of this.employeeList) {
        total += employee.name.length;
      }
    }

    return total;
  }

  brokenMethod(): void {

    // ❌ Compile error: method does not exist
    this.thisMethodDoesNotExist();

    // ❌ Compile error: boolean assigned to number
    this.c = false;
  }
}

export class Employee {

  name: string;
  lastName: string;
  gender: string;
  email: string;
  check: string;
  id: string;

  password: string;
  repPass: string;
}
