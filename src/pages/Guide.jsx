function Guide() {
    return (
        <div className="tasks-page" style={{ maxWidth: '680px', margin: '0 auto', padding: '2rem' }}>
            <div className="page-header">
                <h1 className="page-title">How to use FocusFlow</h1>
            </div>

            <div className="dash-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                    <h3 style={{ margin: '0 0 6px 0', color: '#378ADD', fontFamily: 'JetBrains Mono' }}>📋 Task Board</h3>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#a0aec0', lineHeight: 1.5 }}>
                        Add tasks and assign a priority level. You can folder tasks under tags like **Work**, **Personal**, or **Urgent** and filter them using the sub-tabs below.
                    </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(113, 128, 150, 0.15)', paddingTop: '1rem' }}>
                    <h3 style={{ margin: '0 0 6px 0', color: '#38a169', fontFamily: 'JetBrains Mono' }}>🔥 Habit Tracking & Streaks</h3>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#a0aec0', lineHeight: 1.5 }}>
                        Check off habits daily. Streaks keep incrementing if you log them daily. If you miss completing a habit for a full day, the streak resets back to 0!
                    </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(113, 128, 150, 0.15)', paddingTop: '1rem' }}>
                    <h3 style={{ margin: '0 0 6px 0', color: '#d69e2e', fontFamily: 'JetBrains Mono' }}>⏱ Focus Timer</h3>
                    <p style={{ margin: 0, fontSize: '13.5px', color: '#a0aec0', lineHeight: 1.5 }}>
                        Use Pomodoro Focus blocks (25 mins) followed by short breaks (5 mins). Navigating tabs won't disrupt or reset your clock—it keeps ticking in the background.
                    </p>
                </div>
            </div>

            <div className="dash-card" style={{ marginTop: '20px', border: '1px solid rgba(56, 161, 105, 0.25)', background: 'rgba(56, 161, 105, 0.03)' }}>
                <div className="dash-card-lbl" style={{ color: '#38a169', marginBottom: '8px' }}>☁️ Why Create an Account?</div>
                <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13.5px', color: '#a0aec0', display: 'flex', flexDirection: 'column', gap: '8px', lineHeight: 1.5 }}>
                    <li><strong>Real-time Cloud Syncing:</strong> Keep progress and records synced across all your screens and devices.</li>
                    <li><strong>Streak Preservation:</strong> Stored on secure cloud tables so local cleanups won't wipe your history.</li>
                    <li><strong>Consistency Timelines:</strong> Access logs from past planning weeks displayed directly inside the Analytics graphs.</li>
                    <li><strong>Secure Metadata Profiles:</strong> Unlock awards, customization flags, and custom avatar generators.</li>
                </ul>
            </div>
        </div>
    );
}

export default Guide;
