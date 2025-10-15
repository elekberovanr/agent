const graph = {
  'A': ['B','C'],
  'B': ['D','E'],
  'C': ['F'],
  'D': [],
  'E': [],
  'F': []
};

const orderEl = document.getElementById('order');
const nodes = {};
['A','B','C','D','E','F'].forEach(id => {
  nodes[id] = document.getElementById('node-' + id);
});
const edges = {
  'A-B': document.getElementById('e-A-B'),
  'A-C': document.getElementById('e-A-C'),
  'B-D': document.getElementById('e-B-D'),
  'B-E': document.getElementById('e-B-E'),
  'C-F': document.getElementById('e-C-F'),
};

// Reset visuals
function resetVisual() {
  orderEl.textContent = '—';
  Object.values(nodes).forEach(g => {
    g.querySelector('circle').classList.remove('visited');
  });
  Object.values(edges).forEach(e => e.classList.remove('active'));
  enableButtons(true);
}

// Enable/disable buttons
function enableButtons(enable) {
  ['run-dfs','run-bfs','reset'].forEach(id => {
    const b = document.getElementById(id);
    b.disabled = !enable;
    b.style.opacity = enable ? 1 : 0.6;
  });
}

// DFS recursive
function computeDFS(start) {
  const visited = new Set();
  const order = [];
  function dfs(u) {
    visited.add(u);
    order.push(u);
    for (const v of graph[u]) {
      if (!visited.has(v)) dfs(v);
    }
  }
  dfs(start);
  return order;
}

// BFS iterative
function computeBFS(start) {
  const visited = new Set([start]);
  const q = [start];
  const order = [];
  while (q.length) {
    const u = q.shift();
    order.push(u);
    for (const v of graph[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        q.push(v);
      }
    }
  }
  return order;
}

// Animate visiting nodes
function animateOrder(orderArr) {
  enableButtons(false);
  orderEl.textContent = '';
  let i = 0;
  const interval = 700;
  let prev = null;
  const t = setInterval(() => {
    if (i >= orderArr.length) {
      clearInterval(t);
      enableButtons(true);
      return;
    }
    const cur = orderArr[i];
    const g = nodes[cur];
    g.querySelector('circle').classList.add('visited');

    if (prev) {
      const e = edges[prev + '-' + cur];
      if (e) {
        e.classList.add('active');
        setTimeout(()=> e.classList.remove('active'), interval - 80);
      }
    }

    const curText = orderEl.textContent.trim();
    orderEl.textContent = (curText === '' || curText === '—') ? cur : curText + ' → ' + cur;

    prev = cur;
    i++;
  }, interval);
}

// Buttons
document.getElementById('run-dfs').addEventListener('click', () => {
  resetVisual();
  const order = computeDFS('A');
  animateOrder(order);
});

document.getElementById('run-bfs').addEventListener('click', () => {
  resetVisual();
  const order = computeBFS('A');
  animateOrder(order);
});

document.getElementById('reset').addEventListener('click', resetVisual);
resetVisual();

Object.keys(nodes).forEach(id => {
  nodes[id].addEventListener('click', () => {
    const c = nodes[id].querySelector('circle');
    c.style.transform = 'scale(1.08)';
    setTimeout(()=> c.style.transform = '', 220);
  });
});
