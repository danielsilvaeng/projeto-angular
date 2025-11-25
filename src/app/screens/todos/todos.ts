import { Component, inject, input } from '@angular/core';
import { Title } from "../../components/shered/title/title";
import { TodosService } from '../../services/todos.service';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-todos',
  imports: [Title, MatIconModule],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
readonly todos = inject(TodosService);

addTodos(event: Event) {
  event.preventDefault();

  const inputElement = event.target as HTMLInputElement;

  const title = inputElement.value.trim();
  if (!title) return;
  
    this.todos.add(title);
    inputElement.value = '';
  }
}
