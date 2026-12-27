import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import manifest from '../component/component.json' with { type: 'json' }
import connector from '../component/connectors/todoist.json' with { type: 'json' }
import actions from './fixtures/actions.json' with { type: 'json' }

test('native Todoist declarations and unsigned review fixture agree', () => {
  assert.equal(manifest.id,'todoist')
  assert.equal(manifest.minAidesVersion,'0.8.6')
  assert.deepEqual(connector.connections,[{id:'todoist',origin:'https://api.todoist.com'}])
  assert.equal(actions.length,10)
  assert.deepEqual(actions.map(row=>row.operation),connector.operations.map(op=>op.id))
  for (const [i,op] of connector.operations.entries()) {
    const row=actions[i]
    assert.deepEqual(op.effects,[row.action,'outbound'])
    assert.deepEqual(op.execution,{adapter:'host',version:1,capability:'service',action:row.action,profile:{id:'todoist'}})
    assert.deepEqual(row.callers,op.availability)
    assert.deepEqual(row.uses,op.availability.includes('agent')?['display','localModel']:['display'])
    assert.deepEqual(row.scopes,row.action==='read'?['read']:row.operation==='create'?['read','add']:['read','write'])
    assert.equal(op.availability.includes('widget'),op.id==='tasks')
    assert.ok(op.input.required.includes('resource'))
    assert.equal(op.input.additionalProperties,false)
    if (row.action!=='read') assert.ok(op.input.required.includes(row.operation==='create'?'projectVersion':'version'))
    assert.ok(!op.availability.includes('automation'))
    assert.notEqual(row.action,'delete')
  }
})

test('Skill gives a bilingual ranking workflow and stops on unsafe retries', () => {
  const body=readFileSync(new URL('../component/skills/todoist/SKILL.md',import.meta.url),'utf8')
  for (const example of manifest.skills[0].examples) assert.ok(body.includes(example))
  assert.match(body,/Never resend automatically/)
  assert.match(body,/Do not try another account/)
})

test('synthetic contract cases run with the selected local CLI', () => {
  const command=process.env.AIDES_COMPONENT_CLI
  assert.ok(command,'Set AIDES_COMPONENT_CLI to the reviewed cli/index.mts')
  const run=spawnSync(process.execPath,[command,'test','component','test/fixtures/contracts.json'],{encoding:'utf8'})
  assert.equal(run.status,0,run.stderr+run.stdout)
  assert.equal(JSON.parse(run.stdout).cases,70)
})
