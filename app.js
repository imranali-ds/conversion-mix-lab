const node = id => document.getElementById(id);
const response = await fetch('./data.json');
if (!response.ok) throw new Error('Could not load conversion counts');
const rows = await response.json();
const channels = [...new Set(rows.map(row => row.channel))];
function draw(id, rates) {
  node(id).replaceChildren(...rates.map((rate, index) => {
    const line = document.createElement('div');
    const label = document.createElement('span');
    label.textContent = channels[index];
    const track = document.createElement('span');
    const bar = document.createElement('i');
    bar.style.width = (rate / 0.30 * 100) + '%';
    track.append(bar);
    const value = document.createElement('strong');
    value.textContent = (rate * 100).toFixed(1) + '%';
    line.append(label, track, value);
    return line;
  }));
}
const groups = channels.map(channel => rows.filter(row => row.channel === channel));
draw('observed', groups.map(group => group.reduce((n,r) => n+r.orders,0) / group.reduce((n,r) => n+r.sessions,0)));
for (const row of rows) {
  const line = node('rows').insertRow();
  for (const value of [row.channel,row.audience,row.sessions,row.orders,(100*row.orders/row.sessions).toFixed(1)+'%']) line.insertCell().textContent=value;
}
function update() {
  const share = Number(node('mix').value)/100;
  node('share').textContent = node('mix').value+'%';
  const rates = groups.map(group => group.reduce((total,row) => total + row.orders/row.sessions * (row.audience==='Returning' ? share : 1-share),0));
  draw('adjusted',rates);
  node('finding').textContent = 'At this mix, Social leads Search by '+((rates[1]-rates[0])*100).toFixed(1)+' percentage points.';
}
node('mix').oninput=update;
node('reset').onclick=()=>{node('mix').value=50;update();};
update();
