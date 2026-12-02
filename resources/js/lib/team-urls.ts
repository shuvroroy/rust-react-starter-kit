import type { Team, TeamInvitationContext } from '@/types';

export function dashboardUrl(team?: Pick<Team, 'slug'> | null): string {
    return team ? `/${encodeURIComponent(team.slug)}/dashboard` : '/dashboard';
}

export function teamSettingsUrl(team: Pick<Team, 'slug'>): string {
    return `/settings/teams/${encodeURIComponent(team.slug)}`;
}

export function invitationAuthUrl(path: '/login' | '/register', invitation?: TeamInvitationContext | null): string {
    return invitation ? `${path}?invitation=${encodeURIComponent(invitation.code)}` : path;
}
