    const GOAL = 2400;
    const STORAGE_KEY = 'water-tracker';

    function getTodayKey() {
      return new Date().toISOString().slice(0, 10);
    }

    function loadData() {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { date: getTodayKey(), total: 0, log: [] };
      const data = JSON.parse(raw);
      if (data.date !== getTodayKey()) {
        return { date: getTodayKey(), total: 0, log: [] };
      }
      return data;
    }

    function saveData(data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function render(data) {
      const pct = Math.min(Math.round((data.total / GOAL) * 100), 100);
      const remaining = Math.max(GOAL - data.total, 0);

      document.getElementById('total').textContent = data.total.toLocaleString();
      document.getElementById('remaining').textContent =
        data.total >= GOAL
          ? '目標達成！おめでとうございます'
          : `目標 ${GOAL.toLocaleString()}ml まであと ${remaining.toLocaleString()}ml`;
      document.getElementById('progress').style.width = pct + '%';
      document.getElementById('pct').textContent = pct + '%';

      const logEl = document.getElementById('log');
      if (data.log.length === 0) {
        logEl.innerHTML = '<p class="empty">まだ記録がありません</p>';
      } else {
        logEl.innerHTML = [...data.log].reverse().map(entry => `
          <div class="log-item">
            <span class="log-ml">+${entry.ml}ml</span>
            <span class="log-time">${entry.time}</span>
          </div>
        `).join('');
      }
    }

    function addWater(ml) {
      const data = loadData();
      const now = new Date();
      const time = now.toTimeString().slice(0, 5);
      data.total += ml;
      data.log.push({ ml, time });
      saveData(data);
      render(data);
    }

    function resetToday() {
      if (!confirm('今日のデータをリセットしますか？')) return;
      const data = { date: getTodayKey(), total: 0, log: [] };
      saveData(data);
      render(data);
    }

    render(loadData());