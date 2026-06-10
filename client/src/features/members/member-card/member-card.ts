import { Component, input } from '@angular/core';
import { Member } from '../../../types/member';
import { RouterLink } from "@angular/router";
import { AgePipe } from '../../../core/pipes/age-pipe';
<<<<<<< Updated upstream
=======
import { LikesService } from '../../../core/services/likes-service';
import { PresenceService } from '../../../core/services/presence-service';
>>>>>>> Stashed changes

@Component({
  selector: 'app-member-card',
  imports: [RouterLink, AgePipe],
  templateUrl: './member-card.html',
  styleUrl: './member-card.css'
})
export class MemberCard {
<<<<<<< Updated upstream
=======
  private likesService = inject(LikesService);
  private presenceService = inject(PresenceService);
  protected hasLiked = computed(() => this.likesService.likedIds().includes(this.member().id));
  protected isOnline = computed(() => this.presenceService.onlineUsers().includes(this.member().id));
>>>>>>> Stashed changes
  member = input.required<Member>();
}
