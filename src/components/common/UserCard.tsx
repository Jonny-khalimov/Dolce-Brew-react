import './UserCard.css';
import type { User } from '../../data/users';

export function UserCard({ user }: { user: User }) {
  return (
    <div className="db-user-card">
      <div className="db-user-card__avatar">
        <img src={user.avatar} alt="" loading="lazy" />
      </div>
      <div className="db-user-card__name">{user.name}</div>
      <div className="db-user-card__role">{user.role}</div>
    </div>
  );
}
