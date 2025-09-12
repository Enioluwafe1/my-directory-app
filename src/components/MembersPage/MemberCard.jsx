import "./MemberCard.css";
import { Edit, Trash2 } from "lucide-react";

export default function MemberCard({ member, onEdit, onDelete }) {
    return (
    <div className="member-card">
      <div className="member-header">
        <div>
          <div className={`badge ${member.isFirstTimer ? 'first-timer' : 'member'}`}>
            {member.isFirstTimer ? 'First Timer' : 'Member'}
          </div>
          <div className="member-name">{member.name}</div>
          <div className="member-role">{member.role}</div>
          <div className="member-info">
            <div>📧 {member.email}</div>
            <div>📞 {member.phone}</div>
            <div>📅 Joined: {member.joinDate}</div>
          </div>
        </div>
        <div className="member-actions">
          <button className="action-btn edit" onClick={onEdit}>
            <Edit size={16} />
          </button>
          <button className="action-btn delete" onClick={onDelete}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );

}