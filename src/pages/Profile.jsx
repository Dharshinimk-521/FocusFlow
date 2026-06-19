import useUser from '../hooks/useUser';
import badges from '../data/badges';

function Profile() {
    const { user, profile, tasks, habits, sessions } = useUser();

    // Stats calculations
    const completedTasks = tasks.filter(t => t.completed).length;
    const completedHabits = habits.filter(h => h.completedToday).length;
    const bestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0;

    const statsData = {
        completedTasks,
        completedHabits,
        bestStreak,
        sessions,
        allHabitsToday: habits.length > 0 && habits.every(h => h.completedToday)
    };

    const unlockedBadges = badges.filter(b => b.condition(statsData));

    const joinDate = user?.created_at
        ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        : 'Guest Mode';

    return (
        <div className="tasks-page" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
            <div className="page-header" style={{ flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <img
                    src={profile?.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${user?.id || 'guest'}`}
                    alt="User Avatar"
                    style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(55,138,221,0.1)' }}
                />
                <h1 className="page-title">{profile?.username || user?.email?.split('@')[0] || 'Guest User'}</h1>
                <span className="page-subtitle" style={{ fontSize: '13px', fontFamily: 'JetBrains Mono' }}>
                    Member since: {joinDate}
                </span>
            </div>

            <div className="analytics-stats" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '20px' }}>
                <div className="dash-card">
                    <div className="dash-card-lbl">Cloud Status</div>
                    <div className="dash-card-val" style={{ fontSize: '18px', marginTop: '4px', color: user ? '#38a169' : '#d69e2e' }}>
                        {user ? '☁️ Connected' : ' Local Only'}
                    </div>
                </div>
                <div className="dash-card">
                    <div className="dash-card-lbl">Earned Badges</div>
                    <div className="dash-card-val" style={{ fontSize: '18px', marginTop: '4px' }}>
                        🏅 {unlockedBadges.length} / {badges.length}
                    </div>
                </div>
            </div>

            <div className="dash-card" style={{ marginTop: '20px' }}>
                <div className="dash-card-lbl" style={{ marginBottom: '12px' }}>Unlocked Achievements</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {unlockedBadges.length === 0 ? (
                        <div className="task-empty" style={{ padding: '1rem' }}>No badges unlocked yet. Keep working!</div>
                    ) : (
                        unlockedBadges.map(badge => (
                            <div 
                                key={badge.id} 
                                style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '12px', 
                                    padding: '10px 14px', 
                                    background: 'rgba(255,255,255,0.02)', 
                                    border: '1px solid rgba(113, 128, 150, 0.15)',
                                    borderRadius: '8px' 
                                }}
                            >
                                <span style={{ fontSize: '24px' }}>{badge.icon}</span>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '14px', fontWeight: '700', fontFamily: 'JetBrains Mono' }}>{badge.label}</span>
                                    <span style={{ fontSize: '11px', color: '#718096' }}>{badge.description}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Profile;
