export type AvatarStats = {
  clarity: number;
  calm: number;
  courage: number;
  connection: number;
  trust: number;
  selfLeadership: number;
};

export const defaultAvatar: AvatarStats = {
  clarity: 50,
  calm: 50,
  courage: 50,
  connection: 50,
  trust: 50,
  selfLeadership: 50,
};

export function loadAvatar(): AvatarStats {
  if (typeof window === "undefined") {
    return defaultAvatar;
  }

  const saved = localStorage.getItem("withinYouAvatar");

  if (!saved) {
    return defaultAvatar;
  }

  try {
    return JSON.parse(saved);
  } catch {
    return defaultAvatar;
  }
}

export function saveAvatar(stats: AvatarStats) {
  localStorage.setItem(
    "withinYouAvatar",
    JSON.stringify(stats)
  );
}

export function updateAvatar(
  current: AvatarStats,
  changes: Partial<AvatarStats>
): AvatarStats {
  const updated: AvatarStats = {
    clarity: clamp(
      current.clarity + (changes.clarity || 0)
    ),
    calm: clamp(
      current.calm + (changes.calm || 0)
    ),
    courage: clamp(
      current.courage + (changes.courage || 0)
    ),
    connection: clamp(
      current.connection + (changes.connection || 0)
    ),
    trust: clamp(
      current.trust + (changes.trust || 0)
    ),
    selfLeadership: clamp(
      current.selfLeadership +
        (changes.selfLeadership || 0)
    ),
  };

  saveAvatar(updated);

  return updated;
}

function clamp(value: number) {
  return Math.max(0, Math.min(100, value));
}