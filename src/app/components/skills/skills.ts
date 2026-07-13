import { Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

interface SkillCategory {
  name: string;
  /* Order matters: strongest / most current first */
  tags: string[];
}

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly categories: SkillCategory[] = [
    {
      name: 'Languages',
      tags: ['C#', 'TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', 'Bash', 'C', 'C++'],
    },
    {
      name: 'Frontend',
      tags: ['Angular', 'TypeScript', 'RxJS', 'React', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
      name: 'Backend',
      tags: [
        'ASP.NET Core',
        '.NET',
        'Web API',
        'Entity Framework Core',
        'Spring Boot',
        'Node.js',
        'RESTful APIs',
        'Microservices',
      ],
    },
    {
      name: 'Databases',
      tags: ['MS SQL Server', 'PostgreSQL', 'MySQL', 'Oracle DB'],
    },
    {
      name: 'Cloud & DevOps',
      tags: [
        'Azure (App Services, Functions, Service Bus, Blob Storage, Azure DevOps, App Insights)',
        'AWS',
        'Docker',
        'Kubernetes',
        'Terraform',
        'Git',
        'Linux',
      ],
    },
    {
      name: 'AI & Agentic Development',
      tags: [
        'Claude Code',
        'GitHub Copilot',
        'Google Antigravity IDE',
        'LLM API Integration',
        'Multi-Agent Architecture',
        'LangGraph',
        'RAG',
        'Prompt Engineering',
        'NLP',
      ],
    },
    {
      name: 'Architecture',
      tags: [
        'Clean Architecture',
        'SOLID Principles',
        'Design Patterns',
        'Event-Driven Architecture',
        'Dependency Injection',
      ],
    },
    {
      name: 'Testing & Quality',
      tags: [
        'NUnit',
        'JUnit',
        'Unit Testing',
        'Integration Testing',
        'End-to-End Testing',
        'TDD',
        'Code Review',
      ],
    },
    {
      name: 'Tools & Methods',
      tags: [
        'Visual Studio',
        'IntelliJ IDEA',
        'Jira',
        'Agile Scrum',
        'Mentoring',
        'Stakeholder Communication',
      ],
    },
  ];
}
