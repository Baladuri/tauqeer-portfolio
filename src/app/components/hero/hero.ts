import { Component, OnDestroy, OnInit, signal } from '@angular/core';

const ROLES = [
  'Senior Software Engineer',
  'Full Stack Developer',
  '.NET / Angular Engineer',
  'AI-Assisted Engineer',
];

const ROTATE_INTERVAL_MS = 2200;
const FADE_MS = 350;

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  protected readonly role = signal(ROLES[0]);
  protected readonly fading = signal(false);

  private rotateTimer: ReturnType<typeof setInterval> | undefined;
  private fadeTimer: ReturnType<typeof setTimeout> | undefined;
  private index = 0;

  ngOnInit(): void {
    this.rotateTimer = setInterval(() => {
      this.fading.set(true);
      this.fadeTimer = setTimeout(() => {
        this.index = (this.index + 1) % ROLES.length;
        this.role.set(ROLES[this.index]);
        this.fading.set(false);
      }, FADE_MS);
    }, ROTATE_INTERVAL_MS);
  }

  ngOnDestroy(): void {
    clearInterval(this.rotateTimer);
    clearTimeout(this.fadeTimer);
  }
}
