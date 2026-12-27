import { test } from 'node:test'
import assert from 'node:assert/strict'
import page from '../component/views/agenda.json' with { type: 'json' }
import widget from '../component/widgets/today.json' with { type: 'json' }
import en from '../component/locales/en.json' with { type: 'json' }
import zh from '../component/locales/zh-Hans.json' with { type: 'json' }
import tasks from '../component/connectors/todoist.json' with { type: 'json' }
import preview from './fixtures/preview.json' with { type: 'json' }

function controls(nodes) {
  return nodes.flatMap(n=>[n,...controls(n.children??[])])
}

test('project setup covers link IDs and both sides of a move in both languages', () => {
  const key='connector.todoist.resourceHint'
  assert.match(en[key],/project link.*project ID.*source and destination/)
  assert.match(zh[key],/项目链接.*项目 ID.*来源项目和目标项目/)
})

test('pages bind only the reviewed project and the widget never writes', () => {
  for (const panel of [page,widget]) {
    assert.deepEqual(panel.configuration.required,['resource'])
    assert.equal(panel.configuration.properties.resource.format,'resource')
    for (const source of panel.dataSources) {
      assert.equal(source.input.resource,'$state.resource')
      assert.deepEqual(tasks.operations.find(op=>op.id===source.operation).effects,['read','outbound'])
    }
  }
  assert.equal(widget.target,'agenda')
  assert.equal(widget.dataSources[0].input.period,'agenda')
  assert.equal(widget.actions.length,0)
  assert.deepEqual(page.chat,[{mode:'entry'}])
})

test('selected row, task revision and one operation stay together', () => {
  const nodes=controls(page.layout)
  const grid=nodes.find(n=>n.type==='table'&&n.source==='tasks')
  for (const action of page.actions) {
    const op=tasks.operations.find(op=>op.id===action.operation)
    assert.ok(op.input.required.every(k=>k in action.input))
    assert.ok(nodes.some(n=>n.type==='result'&&n.action===action.id))
    if (action.operation==='create') {
      assert.equal(action.input.projectVersion,'$data.tasks.projectVersion')
    } else {
      assert.ok(controls(grid.children).some(n=>n.type==='button'&&n.action===action.id))
      assert.equal(action.input.id,'$row.id')
      if(op.execution.action!=='read') {
        assert.equal(action.input.version,'$row.version')
        assert.equal(action.input.previous,'$row.title')
      }
    }
  }
  assert.ok(preview.tasks.items.every(task=>task.id&&task.version))
})

test('every visible string and option has a translation in both languages', () => {
  assert.deepEqual(Object.keys(zh).sort(),Object.keys(en).sort())
  for (const panel of [page,widget]) {
    for(const [,k] of JSON.stringify(panel).matchAll(/@l10n:([a-zA-Z0-9._-]+)/g)) {
      assert.ok(en[k]&&zh[k],k)
    }
    for (const node of controls(panel.layout)) {
      if(node.options)assert.equal(node.options.length,node.optionLabels.length)
    }
  }
})

test('Today and overdue previews show overdue work first and preserve due times in all sizes', () => {
  const {version,variants,sample}=widget.widgetPresentation
  assert.equal(widget.size,'medium')
  assert.equal(version,1)
  assert.deepEqual(variants,{small:{maxRows:1},medium:{maxRows:3},large:{maxRows:6}})
  assert.deepEqual(Object.keys(sample),['rows'])
  for (const [locale,overdue] of [[en,'Overdue'],[zh,'已逾期']]) {
    const rows=sample.rows.map(row=>{
      assert.deepEqual(Object.keys(row).sort(),['detail','title','value'])
      return Object.fromEntries(Object.entries(row).map(([field,key])=>{
        assert.match(key,/^@l10n:widget\.today\.sample\./)
        const text=locale[key.slice(6)]
        assert.ok(text)
        assert.doesNotMatch(text,/\$|:\/\/|[{}<>]/)
        return [field,text]
      }))
    })
    assert.equal(rows[0].value,overdue)
    assert.equal(new Set(rows.map(row=>row.title)).size,rows.length)
    assert.deepEqual(rows.slice(1).map(row=>row.value.slice(-5)),['10:30','14:00','17:00'])
    assert.ok(rows.every(row=>/^P[1-4]$/.test(row.detail)))
  }
})
