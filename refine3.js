// The shared chart replaces its contents on workflow and date-range changes.
(() => {
  const panel = document.querySelector('.console .display')
  const products = ['PV Signal', 'PV Case Management', 'PV Reports']
  const readingObserver = new MutationObserver(() => refresh())
  let refresh

  function enhance() {
    readingObserver.disconnect()
    const chart = panel.querySelector('.plot')
    const reading = panel.querySelector('#reading')
    const slider = panel.querySelector('.month')
    const stage = document.querySelector('#switches [aria-pressed=true]').dataset.stage
    panel.querySelector('h2').textContent = products[stage]
    const points = Array.from(chart.querySelectorAll('circle,rect'))
    const series = points.map(point => point.querySelector('title').textContent.split(' '))
    const detail = document.createElement('div')
    detail.className = 'comparison3'
    detail.id = 'comparison3'
    slider.setAttribute('aria-describedby', detail.id)
    reading.after(detail)
    const guide = document.createElementNS(chart.namespaceURI, 'line')
    guide.setAttribute('y2', '140')
    guide.setAttribute('stroke', '#8c411c')
    guide.setAttribute('stroke-dasharray', '4 4')
    chart.insertBefore(guide, points[0])
    refresh = () => {
      const index = Number(slider.value)
      const [month, count] = series[index]
      const previous = series[index - 1]
      const change = previous ? count - previous[1] : 0
      detail.textContent = previous
        ? month + ' · ' + (change === 0 ? 'No change from ' :
          Math.abs(change) + (change > 0 ? ' more than ' : ' fewer than ')) + previous[0]
        : month + ' · Start of period'
      reading.dataset.value = count
      const x = 600 * index / (points.length - 1)
      guide.setAttribute('x1', x)
      guide.setAttribute('x2', x)
    }
    refresh()
    readingObserver.observe(reading, { childList: true })
  }
  enhance()
  new MutationObserver(enhance).observe(panel, {childList: true})
})()
