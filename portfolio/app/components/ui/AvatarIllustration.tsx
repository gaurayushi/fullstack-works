const AvatarIllustration = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    role="img"
    aria-label="Stylized avatar illustration"
  >
    <defs>
      <linearGradient id="avatarIllustrationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#CBACF9" />
        <stop offset="100%" stopColor="#6C5CE7" />
      </linearGradient>
    </defs>
    {/* long hair silhouette */}
    <path
      d="M28 34c0-14 9-25 22-25s22 11 22 25c0 6-2 11-5 15 6 3 9 9 9 19v14H24V68c0-10 3-16 9-19-3-4-5-9-5-15z"
      fill="url(#avatarIllustrationGrad)"
    />
    {/* face negative space */}
    <circle cx="50" cy="34" r="15" fill="#12142c" />
    {/* shoulders */}
    <path
      d="M20 100v-8c0-13 13-23 30-23s30 10 30 23v8H20z"
      fill="url(#avatarIllustrationGrad)"
    />
  </svg>
);

export default AvatarIllustration;
