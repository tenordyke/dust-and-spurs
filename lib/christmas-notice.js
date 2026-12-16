// Christmas 2026 ordering notice stays up through December 25, 2026 in Saskatchewan.
// Order-by dates use America/Regina calendar days. The deadline day itself still counts.

function reginaCalendarDate(now) {
  const when = now instanceof Date ? now : new Date(now);
  if (Number.isNaN(when.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Regina',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(when);
  const value = function (type) {
    const part = parts.find(function (item) { return item.type === type; });
    return part ? part.value : '';
  };
  const year = value('year');
  const month = value('month');
  const day = value('day');
  if (!year || !month || !day) return '';
  return year + '-' + month + '-' + day;
}

function christmasNoticeVisible(now) {
  const stamp = reginaCalendarDate(now);
  if (!stamp) return false;
  return stamp <= '2026-12-25';
}

function deadlineCurrent(deadline, now) {
  const stamp = reginaCalendarDate(now);
  const day = String(deadline || '').trim();
  if (!stamp || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  return day >= stamp;
}

function anyDeadlineRemains(deadlines, now) {
  if (!Array.isArray(deadlines)) return false;
  for (let i = 0; i < deadlines.length; i++) {
    if (deadlineCurrent(deadlines[i], now)) return true;
  }
  return false;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    christmasNoticeVisible: christmasNoticeVisible,
    deadlineCurrent: deadlineCurrent,
    anyDeadlineRemains: anyDeadlineRemains,
  };
}
