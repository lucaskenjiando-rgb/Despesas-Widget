<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#0b0f17" />
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%2316a34a'/><circle cx='50' cy='50' r='22' fill='white'/></svg>" />
  <title>Gastos Widget</title>
  <style>
    :root {
      --bg: #0b0f17;
      --card: #131a26;
      --border: #243044;
      --text: #f3f6fb;
      --muted: #94a3b8;
      --accent: #22c55e;
      --warn: #f59e0b;
      --info: #38bdf8;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, sans-serif;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
    }
    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--muted);
    }
    .status-pill {
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--text);
      font-weight: 600;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    @media (max-width: 520px) and (orientation: portrait) {
      .cards { grid-template-columns: 1fr; }
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 12px;
      min-width: 0;
    }
    .card .label { font-size: 11px; color: var(--muted); }
    .card .value {
      font-size: clamp(17px, 4.2vw, 28px);
      font-weight: 800;
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .card .sub {
      font-size: 11px;
      color: var(--muted);
      margin-top: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .chart-box {
      height: 220px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 12px;
      display: flex;
      flex-direction: column;
    }
    @media (orientation: landscape) {
      .chart-box { flex: 1; height: auto; min-height: 120px; }
    }
    .chart-title { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
    canvas { width: 100%; height: 175px; display: block; }
    .feedback {
      font-size: 12px;
      color: var(--info);
      min-height: 18px;
      padding: 0 2px;
    }
    .composer {
      display: grid;
      grid-template-columns: 64px minmax(0, 1fr) auto;
      gap: 8px;
      align-items: stretch;
      margin-top: auto;
    }
    button { border: 0; border-radius: 14px; font-weight: 700; cursor: pointer; }
    .mic-btn { background: var(--accent); color: #052e16; font-size: 24px; min-height: 56px; }
