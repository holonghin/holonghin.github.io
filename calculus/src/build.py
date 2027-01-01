# 把 data/*.js 併進 page.html，輸出 index.html
import os; os.chdir(os.path.dirname(os.path.abspath(__file__)))
import glob
d=open('data/_common.js',encoding='utf8').read()
for f in sorted(glob.glob('data/s*.js'))+sorted(glob.glob('data/x*.js')): d+='\n{ // '+f[5:]+'\n'+open(f,encoding='utf8').read()+'}'
d+='\n'+open('data/t-summary.js',encoding='utf8').read()+open('data/t-summary1.js',encoding='utf8').read()+'\n'+open('data/t-figs.js',encoding='utf8').read().replace('/*FIGS1*/',open('data/t-figs1.js',encoding='utf8').read()+open('data/t-figs2.js',encoding='utf8').read())
s=open('page.html',encoding='utf8').read(); assert s.count('/*DATA*/')==1
assert s.count('/*TEACH*/')==1
s=s.replace('/*TERMS*/',open('terms.js',encoding='utf8').read()).replace('/*EXTRA*/',open('extra.js',encoding='utf8').read()).replace('/*TEACH*/',open('teacher.js',encoding='utf8').read()).replace('/*DATA*/',d)
# 已更新到學生版的修改：重新建立頁面時要先從線上頁面的 #edits 取回存成 edits.json
import os,json
if os.path.exists('edits.json'): s=s.replace('id="edits">{}<','id="edits">'+json.dumps(json.load(open('edits.json',encoding='utf8')),ensure_ascii=False).replace('<','\\u003c')+'<')
s=s.replace('name="claude:search"','name="description"',1)
open('../index.html','w',encoding='utf8').write(s); print('index.html',len(s.encode()),'bytes')
