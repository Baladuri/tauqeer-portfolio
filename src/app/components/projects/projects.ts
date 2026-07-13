import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface Project {
  title: string;
  description: string;
  tags: string[];
  repo: string;
}

@Component({
  selector: 'app-projects',
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects: Project[] = [
    {
      title: 'AppliCraft',
      description:
        'Multi-agent platform orchestrating LLM pipelines (Claude API, DeepSeek) to automate job application analysis, combining deterministic logic with semantic LLM evaluation.',
      tags: ['Node.js', 'TypeScript', 'Claude API', 'DeepSeek'],
      repo: 'appli-craft',
    },
    {
      title: "Master's Thesis — Hypovigilance Induction",
      description:
        'Unity 3D driving simulator built to induce and detect hypovigilance in drivers, using a neuropsychological CPT paradigm — EEG, eye-tracking, and behavioural data across 23 participants.',
      tags: ['Unity', 'Blender', 'Python', 'EEG'],
      repo: 'Thesis_Hypovigilance-Induction',
    },
    {
      title: 'Tweet Stance Classification (NLP)',
      description: 'Stance classification on tweets using NLP techniques.',
      tags: ['Python', 'NLP', 'scikit-learn'],
      repo: 'Tweet-Stance-Classification-NLP',
    },
  ];

  /* Smaller experiments with AI coding tools — rendered under their own subtitle */
  protected readonly experiments: Project[] = [
    {
      title: 'coding-agent',
      description: 'An agent built with GitHub Copilot that reads a repo, opens PRs, and validates them.',
      tags: ['TypeScript', 'GitHub API', 'Copilot'],
      repo: 'coding-agent',
    },
    {
      title: 'launch-pad',
      description: 'A demo project built to learn Claude Code workflows.',
      tags: ['Node.js', 'Express', 'Claude Code'],
      repo: 'launch-pad',
    },
    {
      title: 'investor-dict',
      description: 'A microfinancing/stock investing demo built with Google Antigravity (Gemini).',
      tags: ['Angular', 'Gemini', 'Firebase'],
      repo: 'investor-dict',
    },
  ];

  protected repoUrl(project: Project): string {
    return `https://github.com/Baladuri/${project.repo}`;
  }
}
