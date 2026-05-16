// === Chat App Logic ===
const messages = document.getElementById('chatMessages');
const input = document.getElementById('chatInput');

// Device state
const devices = {
  light: { name: '客厅灯', on: true, icon: '💡' },
  ac: { name: '空调', on: true, temp: 26, icon: '❄️' },
  curtain: { name: '窗帘', on: false, icon: '🪟' },
  speaker: { name: '音箱', on: false, icon: '🔊' },
  camera: { name: '摄像头', on: true, icon: '📹' },
};

// Predefined responses
const responses = {
  '打开客厅灯': {
    action: () => { setDevice('light', true); },
    reply: '✅ 已打开客厅灯，亮度设置为 80%。'
  },
  '关灯': {
    action: () => { setDevice('light', false); },
    reply: '✅ 已关闭客厅灯。'
  },
  '空调调到24度': {
    action: () => { setDevice('ac', true, { temp: 24 }); },
    reply: '✅ 空调已调至 24°C 制冷模式。'
  },
  '打开窗帘': {
    action: () => { setDevice('curtain', true); },
    reply: '✅ 窗帘已打开，当前开度 100%。'
  },
  '设置回家模式': {
    action: () => {
      setDevice('light', true);
      setDevice('ac', true, { temp: 25 });
      setDevice('curtain', true);
    },
    reply: `✅ 已创建场景「回家模式」：\n\n💡 客厅灯 → 开启（暖光 80%）\n❄️ 空调 → 25°C 制冷\n🪟 窗帘 → 打开\n🔊 音箱 → 播放欢迎音乐\n\n🏠 场景已生效，下次回家自动执行！`
  },
  '晚安': {
    action: () => {
      setDevice('light', false);
      setDevice('ac', true, { temp: 26 });
      setDevice('curtain', false);
      setDevice('speaker', false);
    },
    reply: `✅ 已执行「睡眠模式」：\n\n💡 全部灯光 → 关闭\n❄️ 空调 → 26°C 静音模式\n🪟 窗帘 → 关闭\n🔊 音箱 → 关闭\n📹 摄像头 → 启动夜间监控\n\n🌙 晚安，好梦！`
  },
};

// AI-like general responses
const generalResponses = [
  `好的，我来帮你处理！\n\n正在分析你的需求...\n\n✅ 已为你生成场景方案，设备将在确认后自动执行。`,
  `收到！让我看看能做什么...\n\n✅ 已完成设备控制，所有操作均已生效。`,
  `没问题！我来安排一下：\n\n✅ 场景配置成功，智能家居已为你调整到最佳状态。`,
];

function setDevice(id, on, extra = {}) {
  const el = document.querySelector(`[data-device="${id}"]`);
  if (!el) return;
  const btn = el.querySelector('.device-toggle');
  const status = el.querySelector('.device-status');
  if (btn) {
    btn.classList.toggle('on', on);
    btn.textContent = on ? 'ON' : 'OFF';
  }
  if (status) {
    status.classList.toggle('on', on);
    status.classList.toggle('off', !on);
    if (on) {
      let text = '已开启';
      if (extra.temp) text = `制冷 · ${extra.temp}°C`;
      status.textContent = text;
    } else {
      status.textContent = '已关闭';
    }
  }
}

function toggleDevice(btn) {
  const on = !btn.classList.contains('on');
  btn.classList.toggle('on', on);
  btn.textContent = on ? 'ON' : 'OFF';
  const item = btn.closest('.device-item');
  const status = item.querySelector('.device-status');
  status.classList.toggle('on', on);
  status.classList.toggle('off', !on);
  status.textContent = on ? '已开启' : '已关闭';
}

function addMsg(text, isUser) {
  const div = document.createElement('div');
  div.className = `chat-msg ${isUser ? 'user-msg' : 'ai-msg'}`;
  div.innerHTML = `<span class="chat-label">${isUser ? '你' : 'AI 助手'}</span>${text.replace(/\n/g, '<br>')}`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addMsg(text, true);

  // Simulate typing delay
  setTimeout(() => {
    const matched = responses[text];
    if (matched) {
      matched.action();
      addMsg(matched.reply, false);
    } else {
      // Generic AI response
      const reply = generalResponses[Math.floor(Math.random() * generalResponses.length)];
      addMsg(reply, false);
    }
  }, 600 + Math.random() * 800);
}

function sendQuick(text) {
  input.value = text;
  sendMessage();
}

// Entrance animation
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.feature-card, .step, .tag').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s, transform 0.5s';
    el.style.transitionDelay = `${i * 0.08}s`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100);
  });
});
