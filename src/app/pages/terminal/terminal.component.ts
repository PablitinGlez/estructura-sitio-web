import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './terminal.component.html',
  styleUrl: './terminal.component.css'
})
export class TerminalComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  lines: string[] = [
    'Microsoft(R) Windows 95',
    '   (C)Copyright Microsoft Corp 1981-1996.',
    ''
  ];

  currentPath = 'C:\\WINDOWS>';
  currentInput = '';

  constructor(private router: Router) { }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) { }
  }

  onEnter() {
    const cmd = this.currentInput.trim();
    this.lines.push(this.currentPath + cmd);

    this.processCommand(cmd.toLowerCase());

    this.currentInput = '';
  }

  processCommand(cmd: string) {
    switch (cmd) {
      case 'help':
        this.lines.push('Comandos disponibles:', '  DIR   - Muestra la lista de archivos', '  VER   - Muestra la versión del sistema', '  CLS   - Borra la pantalla', '  DATE  - Muestra la fecha actual', '  EXIT  - Sale al escritorio', '  HELP  - Muestra esta ayuda');
        break;
      case 'ver':
        this.lines.push('Windows 95 [Versión 4.00.950]');
        break;
      case 'cls':
        this.lines = [];
        break;
      case 'date':
        this.lines.push('La fecha actual es: ' + new Date().toLocaleDateString());
        break;
      case 'dir':
        this.lines.push(
          ' El volumen de la unidad C no tiene etiqueta.',
          ' El número de serie del volumen es 1234-5678',
          ' Directorio de C:\\WINDOWS',
          '',
          'COMMAND  COM        93,912  11/07/95  12:00p',
          'WIN      COM        24,876  11/07/95  12:00p',
          'SYSTEM   INI         1,280  02/02/26  01:00a',
          'WIN      INI         9,200  02/02/26  01:00a',
          'SETUP    EXE        15,200  11/07/95  12:00p',
          '          5 archivos       144,468 bytes',
          '          2 directorios  2,048,123 bytes libres'
        );
        break;
      case 'exit':
        this.router.navigate(['/']);
        break;
      case '':
        break;
      default:
        this.lines.push(`Comando o nombre de archivo incorrecto.`);
    }
  }

  focusInput(input: HTMLInputElement) {
    input.focus();
  }
}
