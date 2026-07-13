import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface TimelineEntry {
  role: string;
  company: string;
  period: string;
  summary: string;
}

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly timeline: TimelineEntry[] = [
    {
      role: 'Frontend Developer (Part-time)',
      company: 'Bauhaus-Universität Weimar',
      period: 'Apr 2021 – Apr 2022',
      summary:
        'Built frontend components for a university research project involving ML API integration and NLP model workflows.',
    },
    {
      role: 'Software Developer',
      company: 'Kyrion Technologies',
      period: 'Jul 2014 – Aug 2017',
      summary:
        'Built and maintained Java-based enterprise systems — E-Commerce Portal, CMS, E-Library, Payroll — backed by MySQL.',
    },
  ];
}
