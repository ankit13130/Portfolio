import { Component, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HeroComponent }         from '../../sections/hero/hero.component';
import { AboutComponent }        from '../../sections/about/about.component';
import { ExperienceComponent }   from '../../sections/experience/experience.component';
import { SkillsComponent }       from '../../sections/skills/skills.component';
import { ProjectsComponent }     from '../../sections/projects/projects.component';
import { AchievementsComponent } from '../../sections/achievements/achievements.component';
import { ContactComponent }      from '../../sections/contact/contact.component';
import { ScrollService }         from '../../core/services/scroll.service';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, AboutComponent, ExperienceComponent, SkillsComponent, ProjectsComponent, AchievementsComponent, ContactComponent],
  template: `
    <main>
      <app-hero />
      <app-about />
      <app-experience />
      <app-skills />
      <app-projects />
      <app-achievements />
      <app-contact />
    </main>
  `,
})
export class HomeComponent implements OnInit {
  private readonly scroll = inject(ScrollService);
  private readonly title  = inject(Title);
  private readonly meta   = inject(Meta);

  ngOnInit(): void {
    this.title.setTitle('Ankit Gupta — .NET Full Stack Developer');
    this.meta.updateTag({ name: 'description', content: 'Backend-focused .NET Developer with 2+ years. ASP.NET Core · EF Core · Angular · Azure DevOps. Based in Surat, Gujarat.' });
    this.meta.updateTag({ property: 'og:title',       content: 'Ankit Gupta — .NET Full Stack Developer' });
    this.meta.updateTag({ property: 'og:description', content: 'ASP.NET Core · Angular · Azure DevOps · Entity Framework Core.' });
    this.meta.updateTag({ name: 'twitter:card',       content: 'summary_large_image' });
    this.scroll.init(['hero','about','experience','skills','projects','achievements','contact']);
  }
}
