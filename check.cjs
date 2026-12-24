// Offline checks of the exported filters. No Google or Make account required.
const assert = require('node:assert/strict')
const [read, router] = require('./verification.blueprint.json').flow
const [lookup, status, stamp] = router.routes[0].flow
const [error] = router.routes[1].flow
const row = require('node:fs').readFileSync(__dirname + '/Enrolments.csv','utf8').trim().split(/\r?\n/)[1].split(',')
assert.equal(row.length,13)
assert.equal(row[0],read.mapper.filter[0][0].b)
assert.equal(lookup.mapper.method,'get')
assert.equal(stamp.mapper.cell[0],'M')
assert.equal(status.mapper.cell[0],'H')
function passes(module, changes={}, count=1, api={}) {
  const values = {...row,...changes,__IMTLENGTH__:count}
  function resolve(expr) {
    if (!expr.startsWith('{{')) return expr
    if (expr.startsWith('{{2.')) return api[expr.slice(4,-2)]
    const field = expr.split(String.fromCharCode(96))[1]
    assert.ok(field in values,expr)
    return expr.includes('ifempty') ? values[field] || 'EMPTY' : values[field]
  }
  return module.filter.conditions.some(group=>group.every(({a,o,b})=>{
    const v=resolve(a)
    if(o==='exist') return v!=null
    if(o==='text:pattern') return new RegExp(b).test(v)
    assert.equal(o,'text:equal')
    return String(v)===String(resolve(b))
  }))
}
assert.ok(passes(lookup))
assert.ok(!passes(lookup,{},2))
assert.ok(!passes(lookup,{2:''}))
assert.ok(passes(error,{2:''}))
assert.ok(!passes(error,{2:'',11:'Already logged'}))
assert.ok(!passes(lookup,{9:'PENDING'}))
const res={statusCode:200,'data.userId':'demo','data.courseId':row[4]}
assert.ok(passes(status,{},1,res))
assert.ok(!passes(status,{},1,{...res,'data.courseId':'other'}))
assert.ok(!passes(status,{},1,{...res,statusCode:404}))
assert.ok(!passes(lookup,{7:status.mapper.value,12:'already verified'}))
console.log('PASS: structure, eligibility, missing email, roster match and replay')
